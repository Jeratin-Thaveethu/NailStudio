This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy (GitHub Pages → glamnailart.com)

The site is built as a static export (`output: "export"` in `next.config.ts`; `npm run build` writes to `out/`) and deployed by [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) on every push to `main` (or manually from the Actions tab).

One-time setup:

1. Recommended first: verify `glamnailart.com` under your **account** Settings → Pages → **Verified domains** (prevents domain takeover).
2. **Repo Settings → Pages → Build and deployment → Source:** select **GitHub Actions**.
3. **Repo Settings → Pages → Custom domain:** enter `glamnailart.com` and save. (A `CNAME` file is not used with Actions deployments.)
4. Then, at your DNS provider (remove any default/parking records first), add:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - (optional IPv6) `AAAA` records for `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` record for `www` → `jeratin-thaveethu.github.io`
5. Once the DNS check passes (can take up to 24h), tick **Enforce HTTPS**.

Static export can't use server features (Server Actions, route handlers reading the request, `cookies()`/`headers()`, default image optimization, Cache Components).

> Note: on Windows, `next build` writes prefetch segment files for nested routes into subfolders (e.g. `out/services/__next.services/__PAGE__.txt`), so client-side navigation 404s on those prefetches when serving a locally built `out/`. The Linux CI build produces the correct flat names (`out/services/__next.services.__PAGE__.txt`).
