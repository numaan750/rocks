import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import sanitizeHtml from "sanitize-html";

export const BLOG_POSTS_CACHE_TAG = "rankonpilot-blog-posts";

const slugPattern = /^[a-z0-9][a-z0-9_-]{0,199}$/i;
const allowedTags = [
  ...new Set([
    ...sanitizeHtml.defaults.allowedTags,
    "img",
    "figure",
    "figcaption",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "iframe",
  ]),
];

const sanitizeOptions = {
  allowedTags,
  allowedIframeHostnames: [
    "youtube.com",
    "www.youtube.com",
    "youtube-nocookie.com",
    "www.youtube-nocookie.com",
  ],
  allowedAttributes: {
    a: ["href", "name", "target", "rel", "title"],
    h1: ["id"],
    h2: ["id"],
    h3: ["id"],
    h4: ["id"],
    h5: ["id"],
    h6: ["id"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    iframe: [
      "src",
      "title",
      "width",
      "height",
      "allow",
      "allowfullscreen",
      "loading",
    ],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesAppliedToAttributes: ["href", "src"],
  transformTags: {
    a: sanitizeHtml.simpleTransform(
      "a",
      { target: "_blank", rel: "noopener noreferrer" },
      true,
    ),
    img: (tagName, attributes) => ({
      tagName,
      attribs: { ...attributes, loading: "lazy" },
    }),
  },
};

function firstString(...values) {
  return (
    values.find((value) => typeof value === "string" && value.trim())?.trim() ??
    ""
  );
}

function getApiConfig() {
  const apiUrl = process.env.RANKONPILOT_API_URL?.trim();
  const endpoint = process.env.RANKONPILOT_BLOG_ENDPOINT?.trim();
  const apiKey = process.env.RANKONPILOT_API_KEY?.trim();
  const websiteUrl = process.env.RANKONPILOT_WEBSITE_URL?.trim();

  if (!apiUrl || !endpoint || !apiKey || !websiteUrl) {
    throw new Error(
      "RankOnPilot blog integration is missing one or more required environment variables.",
    );
  }

  let baseUrl;
  let website;
  let endpointUrl;
  try {
    baseUrl = new URL(apiUrl);
    website = new URL(websiteUrl);
    endpointUrl = new URL(endpoint, baseUrl);
  } catch {
    throw new Error("RankOnPilot blog API URLs are invalid.");
  }

  if (
    !["http:", "https:"].includes(baseUrl.protocol) ||
    !["http:", "https:"].includes(website.protocol) ||
    baseUrl.username ||
    baseUrl.password ||
    website.username ||
    website.password ||
    endpointUrl.origin !== baseUrl.origin
  ) {
    throw new Error("RankOnPilot blog API URLs are invalid.");
  }

  endpointUrl.searchParams.set("websiteUrl", websiteUrl);

  return { endpointUrl, apiKey, websiteOrigin: website.origin };
}

function extractPosts(payload, depth = 0) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (!payload || typeof payload !== "object" || depth > 3) {
    return null;
  }

  for (const key of ["blogs", "posts", "articles", "items", "results"]) {
    if (Array.isArray(payload[key])) {
      return payload[key];
    }
  }

  return extractPosts(payload.data ?? payload.result, depth + 1);
}

function getImageUrl(value) {
  const source =
    typeof value === "string"
      ? value.trim()
      : firstString(value?.url, value?.src, value?.secureUrl);

  if (!source) {
    return "";
  }
  if (source.startsWith("/") && !source.startsWith("//")) {
    return source;
  }

  try {
    const url = new URL(source);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.toString()
      : "";
  } catch {
    return "";
  }
}

function getDate(value) {
  if (!value) {
    return { date: "", dateTime: "" };
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return { date: "", dateTime: "" };
  }

  return {
    date: parsedDate.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
    dateTime: parsedDate.toISOString(),
  };
}

function getImageDimension(value, fallback) {
  const dimension = Number(value);
  return Number.isFinite(dimension) && dimension > 0
    ? Math.max(1, Math.round(dimension))
    : fallback;
}

function getSections(sections) {
  if (!Array.isArray(sections)) {
    return [];
  }

  return sections
    .map((section) => {
      if (!section || typeof section !== "object") {
        return null;
      }

      const heading = firstString(section.heading, section.title, section.name);
      if (!heading) {
        return null;
      }

      const id =
        firstString(section.id, section.anchor) ||
        heading
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

      return { id: id.replace(/[^a-z0-9_-]/gi, "-"), heading };
    })
    .filter(Boolean);
}

function addHeadingIds(html, declaredSections) {
  const usedIds = new Set();
  const headings = [];
  const bodyHtml = html.replace(
    /<(h[2-6])\b([^>]*)>([\s\S]*?)<\/\1>/gi,
    (match, tagName, attributes, contents) => {
      const heading = sanitizeHtml(contents, {
        allowedTags: [],
        allowedAttributes: {},
      }).trim();
      if (!heading) {
        return match;
      }

      const existingId = attributes.match(/\bid\s*=\s*["']([^"']+)["']/i)?.[1];
      const declared = declaredSections.find(
        (section) =>
          section.heading.toLowerCase() === heading.toLowerCase() ||
          section.id === existingId,
      );
      const baseId =
        (declared?.id || existingId || heading)
          .toLowerCase()
          .replace(/[^a-z0-9_-]+/g, "-")
          .replace(/^-+|-+$/g, "") || `section-${headings.length + 1}`;
      let id = baseId;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${baseId}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(id);
      headings.push({ id, heading });

      const cleanAttributes = attributes.replace(
        /\s+id\s*=\s*(["'])[^"']*\1/i,
        "",
      );
      return `<${tagName}${cleanAttributes} id="${id}">${contents}</${tagName}>`;
    },
  );

  return { bodyHtml, headings };
}

function getReadTime(value, html, excerpt) {
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return `${Math.ceil(value)} min read`;
  }

  const text = sanitizeHtml(html || excerpt, {
    allowedTags: [],
    allowedAttributes: {},
  });
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(wordCount / 220))} min read`;
}

function getFaqs(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((faq) => {
      if (!faq || typeof faq !== "object") {
        return null;
      }

      const question = sanitizeHtml(firstString(faq.question), {
        allowedTags: [],
        allowedAttributes: {},
      });
      const answer = sanitizeHtml(firstString(faq.answer), {
        allowedTags: [],
        allowedAttributes: {},
      });

      return question && answer ? { question, answer } : null;
    })
    .filter(Boolean);
}

function normalizePost(record, websiteOrigin) {
  if (!record || typeof record !== "object") {
    return null;
  }

  const rawWebsiteUrl =
    record.websiteUrl ??
    record.website_url ??
    record.website?.url ??
    record.siteUrl ??
    record.site_url ??
    record.site?.url ??
    (typeof record.website === "string" ? record.website : "");

  if (rawWebsiteUrl) {
    try {
      if (new URL(rawWebsiteUrl).origin !== websiteOrigin) {
        return null;
      }
    } catch {
      return null;
    }
  }

  const status = firstString(record.status, record.state).toLowerCase();
  if (
    (status && status !== "published") ||
    record.published === false ||
    record.isPublished === false
  ) {
    return null;
  }

  const slug = firstString(record.slug, record.path).replace(/^\/+|\/+$/g, "");
  const title = firstString(record.title, record.name);
  if (!slugPattern.test(slug) || !title) {
    return null;
  }

  const rawHtml = firstString(
    record.bodyHtml,
    record.body_html,
    record.contentHtml,
    record.content_html,
    record.html,
    record.content,
    record.body,
  );
  const declaredSections = getSections(
    record.sections ?? record.tableOfContents ?? record.table_of_contents,
  );
  const sanitizedHtml = sanitizeHtml(rawHtml, sanitizeOptions);
  const { bodyHtml, headings } = addHeadingIds(
    sanitizedHtml,
    declaredSections,
  );
  const rawExcerpt = firstString(
    record.excerpt,
    record.metaDescription,
    record.meta_description,
    record.description,
  );
  const excerpt =
    sanitizeHtml(rawExcerpt, { allowedTags: [], allowedAttributes: {} }) ||
    sanitizeHtml(rawHtml, { allowedTags: [], allowedAttributes: {} })
      .trim()
      .slice(0, 220);
  const publishedAt =
    record.dateTime ??
    record.publishedAt ??
    record.published_at ??
    record.createdAt ??
    record.created_at;
  const { date, dateTime } = getDate(publishedAt);
  const image = getImageUrl(
    record.image ??
      record.featuredImage ??
      record.featured_image ??
      record.featuredImageUrl ??
      record.featured_image_url ??
      record.coverImage ??
      record.cover_image,
  );
  const rawCategory =
    record.category ?? record.categoryName ?? record.category_name;
  const category = Array.isArray(rawCategory)
    ? rawCategory
        .map((item) =>
          typeof item === "string"
            ? item
            : firstString(item?.name, item?.title),
        )
        .filter(Boolean)
        .join(", ")
    : typeof rawCategory === "object"
      ? firstString(rawCategory?.name, rawCategory?.title) || "Rock Identifier"
      : firstString(rawCategory) || "Rock Identifier";

  return {
    id: firstString(record.id, record._id, slug),
    slug,
    title,
    excerpt,
    date,
    dateTime,
    readTime: getReadTime(
      record.readTime ?? record.read_time ?? record.readingTime,
      rawHtml,
      excerpt,
    ),
    category,
    author: firstString(
      record.authorName,
      record.author_name,
      record.author?.name,
      typeof record.author === "string" ? record.author : "",
    ),
    image,
    imageAlt: firstString(record.imageAlt, record.image_alt, title),
    imageWidth: getImageDimension(
      record.imageWidth ?? record.image_width ?? record.image?.width,
      1200,
    ),
    imageHeight: getImageDimension(
      record.imageHeight ?? record.image_height ?? record.image?.height,
      800,
    ),
    sections: headings.length ? headings : declaredSections,
    faqs: getFaqs(record.faqs ?? record.faq),
    bodyHtml,
  };
}

async function loadBlogPosts() {
  const { endpointUrl, apiKey, websiteOrigin } = getApiConfig();
  const records = [];
  const seenSlugs = new Set();
  const limit = 100;
  const maxPages = 100;

  for (let page = 1; page <= maxPages; page += 1) {
    const requestUrl = new URL(endpointUrl);
    requestUrl.searchParams.set("page", String(page));
    requestUrl.searchParams.set("limit", String(limit));

    let response;
    try {
      response = await fetch(requestUrl, {
        method: "GET",
        cache: "force-cache",
        next: { revalidate: 3600, tags: [BLOG_POSTS_CACHE_TAG] },
        signal: AbortSignal.timeout(15000),
        headers: {
          Accept: "application/json",
          "x-api-key": apiKey,
        },
      });
    } catch (error) {
      throw new Error("Could not connect to the RankOnPilot blog API.", {
        cause: error,
      });
    }

    if (!response.ok) {
      throw new Error(
        `RankOnPilot blog API returned HTTP ${response.status} on page ${page}.`,
      );
    }

    let payload;
    try {
      payload = await response.json();
    } catch (error) {
      throw new Error("RankOnPilot returned an invalid JSON response.", {
        cause: error,
      });
    }

    const pageRecords = extractPosts(payload);
    if (!pageRecords) {
      throw new Error(
        "RankOnPilot response did not contain a blog article list.",
      );
    }
    if (!pageRecords.length) {
      break;
    }

    let newRecords = 0;
    for (const record of pageRecords) {
      if (!record || typeof record !== "object") {
        continue;
      }
      const uniqueKey = firstString(
        record.slug,
        record.path,
        record.id,
        record._id,
      );
      if (!uniqueKey || seenSlugs.has(uniqueKey)) {
        continue;
      }
      seenSlugs.add(uniqueKey);
      records.push(record);
      newRecords += 1;
    }

    if (newRecords === 0) {
      break;
    }

    const pagination =
      payload?.pagination ??
      payload?.data?.pagination ??
      payload?.meta ??
      payload?.data?.meta ??
      {};
    const totalPages = Number(pagination.totalPages ?? payload?.totalPages);
    const hasMore = pagination.hasMore ?? payload?.hasMore;

    if (
      (Number.isFinite(totalPages) && totalPages > 0 && page >= totalPages) ||
      hasMore === false ||
      (hasMore !== true &&
        !(Number.isFinite(totalPages) && totalPages > 0) &&
        pageRecords.length < limit)
    ) {
      break;
    }
  }

  return records
    .map((record) => normalizePost(record, websiteOrigin))
    .filter(Boolean)
    .sort(
      (first, second) =>
        (Date.parse(second.dateTime) || 0) -
        (Date.parse(first.dateTime) || 0),
    );
}

export async function getBlogPostsResult() {
  "use cache";

  cacheTag(BLOG_POSTS_CACHE_TAG);
  try {
    const posts = await loadBlogPosts();
    cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
    return { available: true, posts };
  } catch (error) {
    console.error("Could not load RankOnPilot blog articles:", error);
    cacheLife("seconds");
    return { available: false, posts: [] };
  }
}

export function getBlogPostSummary(post) {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    dateTime: post.dateTime,
    readTime: post.readTime,
    category: post.category,
    image: post.image,
    imageAlt: post.imageAlt,
    imageWidth: post.imageWidth,
    imageHeight: post.imageHeight,
  };
}

export async function getBlogPostPageData(slug) {
  "use cache";

  cacheTag(BLOG_POSTS_CACHE_TAG);
  const result = await getBlogPostsResult();
  if (!result.available) {
    cacheLife("seconds");
    return { unavailable: true };
  }

  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
  const post = result.posts.find((item) => item.slug === slug);
  if (!post) {
    return null;
  }

  const relatedPosts = result.posts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 5)
    .map(getBlogPostSummary);

  return { post, relatedPosts };
}
