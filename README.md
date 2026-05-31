# Purpose Intel

Premium podcast website for Purpose Intel: "Intelligence for a purposeful life."

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui base setup
- next-themes
- Zod
- Vitest

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Useful Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Content

Mock content lives in `src/content/site.ts`.

The local content/admin guide lives in `src/content/admin/README.md`, with a reusable draft template in `src/content/admin/episode-draft.ts`.

Episode preview URLs follow `/episodes/[slug]`.

## Features

- Full responsive podcast site with home, library, episode detail, about, guests, topics/playlists, newsletter, membership, and contact pages.
- Official Purpose Intel brand assets, favicon, wordmarks, podcast cover, and web color tokens.
- Global audio player with queue, seek, skip, speed, volume, mini/expanded modes, and localStorage progress when published audio exists.
- Search and filters by title, guest, tags, transcript, topic, guest, season, duration, date, and popularity.
- Transcript viewer with clickable timestamps, active highlighting, transcript search, and copy quote.
- Saved episodes and Listen Later via localStorage.
- Mock newsletter, contact, and checkout API routes.
- RSS feed, sitemap, robots, dynamic metadata, Open Graph metadata, and podcast structured data. RSS only includes published episodes with real audio URLs.

## Environment

Copy `.env.example` to `.env.local` when connecting production services.

Newsletter and membership are intentionally in waitlist/mock mode for launch. Checkout is not publicly enabled yet.

## Deploying To Vercel

Vercel auto-detects this as a Next.js app. Use these defaults:

- Framework preset: Next.js
- Build command: `npm run build`
- Install command: `npm install`
- Output directory: leave blank

For the first deployment, `NEXT_PUBLIC_SITE_URL` can stay unset if Vercel system environment variables are exposed. The app will fall back to `NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL` or `NEXT_PUBLIC_VERCEL_URL`.

When you add a custom domain, set `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings to the final canonical URL, for example:

```env
NEXT_PUBLIC_SITE_URL=https://purposeintel.com
```
