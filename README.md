# APK Demon (apkdemon.com.pk)

Next.js site for [apkdemon.com.pk](https://apkdemon.com.pk) — editorial APK install guides for Android apps and games used in Pakistan.

Posts are authored as Markdown files in this repo.

## Getting Started

Copy the environment template and set your values:

```bash
cp .env.example .env.local
```

Useful variables:

- `NEXT_PUBLIC_SITE_URL` — `https://apkdemon.com.pk`
- `NEXT_PUBLIC_SITE_NAME` — `APK Demon`
- `NEXT_PUBLIC_SITE_TITLE` / `NEXT_PUBLIC_SITE_DESCRIPTION` — SEO defaults

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the site.

## Publishing a post

1. Create `content/posts/your-slug.md` with YAML frontmatter and a Markdown body.
2. Put images in `public/images/posts/` and reference them as `/images/posts/...`.
3. Deploy (or refresh `npm run dev`).

Frontmatter fields:

```yaml
---
title: Your Guide Title
slug: your-slug
date: 2026-10-12
modified: 2026-10-12
excerpt: Short summary for cards and SEO.
categories: [apps, tools]
featuredImage: /images/posts/your-slug.svg
seoTitle: Optional SEO title
seoDescription: Optional SEO description
focusKeyword: optional keyword
author: APK Demon
---
```

Category slugs match the catalog in `src/lib/categories.ts` (for example `tools`, `casual`, `casino-games`).

The `content/posts/` folder starts empty — add Markdown files there to publish guides.

## Deploy

```bash
npm run build
npm start
```

Set the environment variables on your hosting platform before deploying.
