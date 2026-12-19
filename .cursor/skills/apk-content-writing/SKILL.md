---
name: apk-content-writing
description: >-
  Writes SEO APK/game download articles from a keyword only, using the ranked
  Google APK article structure (Additional Info box, hook intro, Contents,
  features, pros/cons, install steps, FAQ, closing CTA). Use when the user
  gives a keyword/title like "2JBET", "Ben 10 APK", "write article", "write
  content", "APK guide", or asks to draft a post for apkdemon.com.pk.
---

# APK Content Writing Skill

When the user provides **only a keyword** (or keyword + a few facts), write a full APK/game guide that matches ranked Google APK pages (Ben 10 / NusaSlots / JKTWIN / LuckyMino / JKT8 / R789 / 888 Casino / JILI style).

## Workflow

1. Read this skill fully before writing.
2. Infer app name, category, and angle from the keyword.
3. **Research top-ranked `.pk` / `.com.pk` pages before drafting** (mandatory). Search `{keyword} APK site:.pk` / `site:.com.pk`, open the strongest ranking pages, and grab useful content: **app size**, version, Android req, title angles, FAQ intents, deposit/withdraw claims. Prefer those Additional Info numbers over inventing.
4. **App size source order:** (1) user-measured file size if given → (2) consensus from top `.pk` / `.com.pk` ranking pages → (3) only then a last-resort plausible value. Keep `appSize`, Additional Info, install steps, and `seoDescription` consistent. Prefer **user screenshots + referral** for live UI over competitor fluff; never invent guaranteed earnings.
5. Prefer packaging as `content/posts/<slug>.md` for this repo when the user is building a site post (YAML frontmatter + markdown). Otherwise deliver clean markdown.
6. For real-money / casino keywords: include **18+**, deposits/withdrawals notes, and responsible-play line. Do not invent guaranteed earnings.
7. Keep **one primary download CTA** (frontmatter `downloadUrl` or a single Download heading). Avoid sprinkling extra outbound URLs in the body unless the user provides them.
8. **Always ship a unique lightweight visual theme** for the new keyword (see Theme rules below) — hero, **download button**, tables/TOC — matched to screenshots/logo when provided. The Download CTA must visibly change with the brand (sample Deposit/Login/Register hex → `heroTheme`); never reuse the previous post’s button color by habit.

## Theme rules (unique per keyword — keep load light)

Every new apkdemon keyword/post must feel visually distinct from the last ones. Do this with **CSS-only** themes (no heavy video, Lottie, big hero video, extra JS libraries, or multi-MB decorative assets).

### What must change per brand

| Surface | Make unique |
| --- | --- |
| Hero panel | Background gradient / border / accent vars |
| Download CTA | Solid or simple 1–2 stop gradient matching in-app Login/Register |
| Age / rating chips | Accent border + badge fill |
| Fact boxes | Border + soft tint |
| Page TOC / FAQ / tables | Header stripe, row zebra, link color |
| Homepage card (if themed) | Prefer same `heroTheme` so listing feels consistent |

### How to pick colors

**Standing order (user):** If screenshots are attached for a new post, **always** sample the UI accent from those shots and apply that `heroTheme` — never skip this or default to the last post’s theme.

1. **Homepage screenshot first (required when provided):** sample Deposit / Login / Register CTA → logo accent → active bottom-nav / tab. Match `heroTheme` + download CTA to that hex.
2. Prefer existing `heroTheme` if it already matches (gold, amber, green, lime, olive, jade, blue, azure, pink, orange, maroon, purple, teal, brown, silver, red, navy, forest). Example: bright electric Deposit blue (`~#1478e8` / `#2f9bff`) → `blue`, not muted teal `azure`. Yellow Deposit CTA → `amber` or `gold` (pick the closer key; don’t copy the previous keyword’s theme by habit). White/light lobby + olive Login (~`#9cbb04`) → `olive` (light theme), not dark emerald `green` or apple `lime`. Dark green lobby + bright yellow CTA (~`#21654a` / `#fadf37`) → `jade`, not black `gold` or teal `forest`.
3. If none match, **add a new lightweight theme key** (e.g. `purple`) across:
   - `content/posts/{slug}.md` → `heroTheme: {key}`
   - `src/types/post.ts` + `src/lib/posts.ts` + `AnimatedPostHero.tsx` + `[slug]/page.tsx`
   - `src/app/globals.css` → `.post-hero-theme-{key}` + `.post-page-theme-{key}`
4. Reuse class patterns from an existing theme block; only swap hex values and CTA style — do **not** invent new animation stacks or image filters.
5. In the wrap-up, briefly note the sampled accent hex when a homepage shot was provided.

### Performance constraints

- CSS variables + small gradients only; avoid `backdrop-filter` stacks, huge box-shadows, or animated backgrounds.
- **Always ship WebP.** If the user uploads PNG/JPG/JPEG (logos, screenshots, OG, icons), convert them to `.webp` before saving under `public/images/posts/{slug}/` and reference only `.webp` in markdown/frontmatter. Do not leave PNG/JPG in the post asset folder unless a hard tooling limit blocks conversion (then convert as soon as possible).
- **Never re-enable Next/Vercel Image Optimization** (`images.unoptimized` must stay `true` in `next.config.ts`). Paid optimizer 402s break WebP logos/cards site-wide.
- **Smooth scroll on every post (required):** keep screenshot strips light — resize long phone shots to ~720px wide WebP (quality ~78–85), prefer `loading="lazy"` / `decoding="async"`, never animate/transform `.shot-slideshow` / `.shot-grid` / figures on scroll. Post body must not use heavy Framer scroll reveals.
- No extra fonts per post; no particle canvases; no autoplay media in hero.
- One featured logo + only the screenshots the user supplied.

### Mobile + desktop (required)

- Always design for **~375px mobile and desktop** — no desktop-only assumptions.
- Additional Info tables use global CSS: desktop table, mobile stacked Field/Value cards (no sideways squeeze).
- Check hero CTA, fact boxes, shot grids, TOC, and tables do not overflow or clip on small screens.
- Do not add wide multi-column markdown tables without a mobile plan (prefer 2-column Field/Value).

### Screenshot placement (required)

- **Keep every user-supplied UI screenshot in the article** (no orphan files).
- Put **all** screenshots in a main **Screenshots** library using `<div class="shot-slideshow">` (left/right arrows + swipe).
- **Also** place matching shots **inline** where they fit, using `shot-slideshow` (or `shot-grid` if only 1–2 images):
  - **login / register** under Register & Login
  - **deposit / withdraw** under Deposit & Withdraw
  - **customer support** under Support / Message Center
  - bonuses / lobby extras under Bonuses when relevant
- Inline repeats of gallery images are OK when they help the how-to steps.
- If a category image is missing, skip that slot; never invent fake screenshots.

## Hard structure (follow in order)

Use this skeleton. Section titles may be lightly renamed to fit the keyword, but **order and job of each block must stay**.

```markdown
# {Name} APK v{version}
{Developer / studio line}

{One-line hook under the title}

## Download
Download APK ({size})

## Screenshots
(Placeholder captions — 4–8 “{Name} screenshot” lines if no images yet)

## Additional Info
| Field | Value |
| Name | {Name} |
| Package Name | com.{slug} |
| Category | {Action|Card|Casino|…} |
| Version | {x.y} |
| Size | {NN MB} |
| Requires Android | {N.N and up} |
| Last Updated | {Month DD, YYYY} |

## Intro hook (2–4 short paragraphs)
- Relatable opener + what the app is
- Who it’s for (Pakistan / Android when relevant)
- Soft CTA: download / explore today

## Contents
Use a stylish TOC nav (not a plain bullet list):

```html
<nav class="post-toc" aria-label="Table of contents">
  <p class="post-toc-label">Contents</p>
  <ol class="post-toc-list">
    <li><a href="#slug-matching-h2">Section title</a></li>
  </ol>
</nav>
```

Anchor `href`s must match auto-generated H2 ids (slugified heading text).

## What is {Name}? / About
- Clear definition
- Core loop / mission
- Why this APK version matters on mobile

## Story / What’s inside / Highlights / Key features
Pick ONE primary pattern that fits the keyword:

**A – Story + Features (action/adventure)**
- Storyline section
- Numbered Key Features (6–8)
- Characters / modes if relevant

**B – Casino / social slots**
- What’s Inside / Highlights (bullets with bold lead-ins)
- The Good and the Bad (Pros / Cons)
- Privacy and Security (short)

**C – Licensed real-money**
- Reviewed-style about blurb
- Key features (slots, live, banking, responsible tools)
- Important notes (18+, verification, regional limits)
- How to use on Android (numbered)

## Getting the most out of {Name} (optional but preferred)
5 practical tips / habits

## How to Install {Name} APK
Numbered steps:
1. Tap Download APK on this page
2. Enable Install unknown apps / Unknown Sources
3. Open the file in Downloads
4. Install
5. Open app and register / play

## FAQ / Common Questions
5–7 Q&As (free? offline? safe? deposits? unlocks? platforms?)

## Closing CTA
Worth the download? / Bottom line / Must-try — end with clear download nudge
```

## Voice & SEO rules (from ranked samples)

- Conversational, scannable, **short paragraphs**
- Keyword naturally in H1, first 100 words, one H2, FAQ, and closing
- Bold lead-ins on feature bullets: `**Feature name:** explanation`
- Light first-person OK (“in my experience”, “I tested this”) — don’t overdo
- Pros/cons when the niche is casual casino/slots
- No keyword stuffing; no fake “guaranteed win” claims
- Target **1000–1500 words** for apkdemon.com.pk posts (hard range unless user overrides)

## APK Demon frontmatter (when saving a post)

```yaml
---
title: "{Name} APK Download for Android — {benefit} in Pakistan"
slug: "{slug}"
date: YYYY-MM-DD
modified: YYYY-MM-DD
excerpt: "{1–2 sentence SEO excerpt}"
categories: [games, casino-games]  # or action / card as fits
featuredImage: /images/posts/{slug}/logo.webp
featuredImageAlt: "{Name} app logo"
downloadUrl: "{user referral or official link}"
downloadLabel: "Download {Name} APK"
appVersion: "x.y.z"
appSize: "NN MB"
appRequires: "Android N.N+"
appPlatform: Android
depositSummary: "{one line for chatbot — if real-money}"
withdrawSummary: "{one line for chatbot — if real-money}"
seoTitle: "{Name} APK Download for Android Pakistan | APK Demon"  # 30–65 chars
seoDescription: "{120–160 chars — never under 120}"
focusKeyword: "{keyword} apk"
richSnippet: howto
author: APK Demon
---
```

Set `heroTheme` to a **unique** key for this brand (existing or newly added). Add `heroCoverImage` only when the user supplies cover art.

## SEO 100 (mandatory before wrap-up)

**User standing order:** every new post must score **100%** on the on-page checklist in `.cursor/rules/apkdemon-seo-100.mdc` (16/16). Especially: `seoDescription` **120–160** chars, keyword in title/slug/intro/H2/alts, 1000–1500 words, FAQ, internal links, 18+ for real-money. Fix any miss in the same turn — do not ship at 94/100.

## Research checklist before drafting

- [ ] Keyword → slug, display name, category
- [ ] Version / size / Android / package (given or plausible)
- [ ] Download / referral URL (use placeholder only if missing)
- [ ] Deposit/withdraw reality (USDT, JazzCash maintenance, etc.) if casino
- [ ] 18+ note if real-money
- [ ] Brand colors sampled → unique `heroTheme` (hero + CTA + tables) without heavy assets
- [ ] SEO checklist 16/16 (seoDescription length, keyword placement, word count)

## Output

1. Write the full article in the structure above.
2. If in this repo and user wants a post: create/update `content/posts/{slug}.md`.
3. Verify SEO checklist **100/100** before wrap-up; fix misses immediately.
4. Reminder: chatbot auto-reads new posts — optional `depositSummary` / `withdrawSummary` improve answers.

## Extra detail

For expanded section examples distilled from the sample articles, see [reference.md](reference.md).
