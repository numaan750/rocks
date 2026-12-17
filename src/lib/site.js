const localSiteUrl = "http://localhost:3000";

function parseSiteUrl(value) {
  if (!value?.trim()) return null;

  const candidate = value.trim();
  const withProtocol = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;

  try {
    const url = new URL(withProtocol);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    return new URL(url.origin);
  } catch {
    return null;
  }
}

export function getSiteUrl() {
  const candidates = [
    process.env.SITE_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];

  for (const candidate of candidates) {
    const siteUrl = parseSiteUrl(candidate);
    if (siteUrl) return siteUrl;
  }

  return new URL(localSiteUrl);
}
