# Purpose Intel Local Content Admin

Episodes are local TypeScript content in `src/content/site.ts`.

To create or edit an episode:

1. Copy `newEpisodeDraft` from `src/content/admin/episode-draft.ts`.
2. Add the complete episode object to the `episodes` array in `src/content/site.ts`.
3. Keep `slug` unique and use the brand cover assets in `public/assets`.
4. Add transcript entries with `start` and `end` values in seconds.
5. Preview at `/episodes/[slug]` and verify transcript timestamps, chapters, resources, and related episodes.

Required fields: title, slug, description, cover image, guest, transcript, chapters, tags, and resources.

Use `audioUrl: null`, `publishedAt: null`, `duration: null`, and `status: "coming-soon"` until real audio is ready.
