# 08: Static Export Configuration and Vercel Deploy

## Goal

Configure the Next.js app for static export and ensure it deploys cleanly to Vercel.

## What to do

### 1. Configure static export

In `next.config.ts`, add:

```ts
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Required for static export — no image optimization server
  },
};
```

Static export means:
- No server-side rendering at deploy time.
- No API routes.
- No `getServerSideProps`.
- All pages are pre-rendered to HTML at build time.

This is fine for our use case — the site is entirely static content.

### 2. Verify build

Run `npm run build` and confirm:
- All pages (`/`, `/about`, `/join`, `/donate`) generate static HTML.
- No build errors related to dynamic features.
- The `out/` directory contains the expected HTML, CSS, JS, and image assets.

### 3. Vercel configuration

- Vercel auto-detects Next.js. For static export, it should just work.
- Ensure there's no `vercel.json` overriding defaults unless needed.
- If a custom domain is being used (ladysmithsearchandrescue.com), that's a DNS configuration step outside this task — just note it.

### 4. Clean up default assets

Remove the Next.js starter assets that aren't used:
- `public/file.svg`
- `public/globe.svg`
- `public/next.svg`
- `public/vercel.svg`
- `public/window.svg`

Keep `app/favicon.ico` (replace with an LSAR favicon later if one exists).

## Files to create or modify

| File | Action |
|------|--------|
| `next.config.ts` | Modify — add `output: 'export'` and `images.unoptimized` |
| `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | Delete |

## Acceptance criteria

- [ ] `npm run build` succeeds with no errors.
- [ ] Output is a static export (files in `out/` directory).
- [ ] All four pages render correctly from the static build.
- [ ] No unused default assets remain in `public/`.
- [ ] Deploy to Vercel works (or is confirmed ready to deploy).
