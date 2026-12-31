This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

Use Node.js 24.15+ on the 24.x line and the pnpm version pinned in package.json.

Create a local `.env.local` with `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN` and `BASE_URL`. Set `NEXT_PUBLIC_SANITY_API_VERSION` to override the default. Use a read-only viewer token for draft previews.

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Open [the site](http://localhost:3000) or [Sanity Studio](http://localhost:3000/studio). Development and production builds regenerate the Sanity schema and query types.

Run both checks before deploying. Next.js 16 no longer runs ESLint during the production build.

```bash
corepack pnpm lint
corepack pnpm build
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
