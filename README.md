This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Set the public production origin so canonical, Open Graph, and Twitter image
URLs resolve to the custom domain. Vercel's production URL is used
automatically when this value is omitted:

```env
SITE_URL=https://your-rock-identifier-domain.com
```

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Contact form email

The contact form sends submissions through Gmail using Nodemailer. Add these
two values to `.env.local` in the project root:

```env
EMAIL=your-gmail-address@gmail.com
APP_PASSWORD=your-16-character-gmail-app-password
```

Create a Google App Password for the account used in `EMAIL`; do not use your
regular Gmail password. Keep `.env.local` private and restart the development
server after adding or changing these values. The contact CAPTCHA is generated
and verified by the app, expires after 10 minutes, and allows up to five
incorrect attempts.

CAPTCHA challenges are held in the Node.js process memory. Run this app as a
single persistent Node.js instance; multi-instance/serverless deployments need
a shared challenge store to keep verification consistent across requests.

## RankOnPilot blog

The blog listing and article routes fetch published articles from RankOnPilot.
Set these server-side environment variables in `.env.local` and in the
production hosting environment. Do not prefix secret values with
`NEXT_PUBLIC_`:

```env
RANKONPILOT_API_URL=https://www.rankonpilot.com
RANKONPILOT_BLOG_ENDPOINT=/api/public/blogs
RANKONPILOT_API_KEY=your-rankonpilot-api-key
RANKONPILOT_WEBSITE_URL=https://your-rock-identifier-domain.com
RANKONPILOT_WEBHOOK_SECRET=your-webhook-signing-secret
RANKONPILOT_WEBHOOK_BEARER_TOKEN=your-webhook-bearer-token
RANKONPILOT_WEBHOOK_URL=https://your-rock-identifier-domain.com/api/rankonpilot
```

Set `RANKONPILOT_WEBSITE_URL` to the exact website/domain registered in
RankOnPilot; it is used to request and validate articles for this site. In
RankOnPilot, set the webhook callback URL to the value in
`RANKONPILOT_WEBHOOK_URL` and configure the matching secret and bearer token.
The webhook validates both credentials and the signed payload before
revalidating the blog cache. Published articles appear at `/blog` and
`/blog/[slug]`. Restart the app after changing environment variables.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
