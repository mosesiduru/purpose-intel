# Purpose Intel Agent Notes

This is a Next.js App Router project for a premium podcast website.

## Commands

- `npm run dev`
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`

## Implementation Guidelines

- Keep public content in `src/content/site.ts` and maintain strong TypeScript models in `src/content/types.ts`.
- Use official brand colors from `src/app/globals.css`: Purpose Black `#0A0A0A`, Intel Orange `#F16E4A`, Warm Cream `#F7F1EA`.
- Use the local admin template in `src/content/admin/episode-draft.ts` when adding episodes.
- Keep audio-player behavior centralized in `src/components/audio/audio-provider.tsx`.
- Avoid unnecessary `any` types.
- Preserve accessibility on interactive controls and forms.
- Use local/mock data unless real backend credentials are intentionally added.
