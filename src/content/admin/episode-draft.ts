import { episodeDraftTemplate } from "@/content/site";
import type { EpisodeDraft } from "@/content/types";

export const newEpisodeDraft: EpisodeDraft = {
  ...episodeDraftTemplate,
};

export const episodeFieldChecklist = [
  "title",
  "slug",
  "description",
  "audioUrl",
  "coverImage",
  "guestId",
  "transcript",
  "chapters",
  "tags",
  "resources",
] satisfies Array<keyof EpisodeDraft>;
