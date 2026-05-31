import type { Episode } from "@/content/types";
import { getGuest } from "@/content/site";

export type EpisodeFilters = {
  query?: string;
  topic?: string;
  guest?: string;
  season?: string;
  duration?: "short" | "medium" | "long" | "";
  date?: "newest" | "oldest" | "";
  popularity?: "popular" | "hidden-gems" | "";
};

function includes(value: string, query: string) {
  return value.toLowerCase().includes(query.toLowerCase());
}

export function episodeSearchText(episode: Episode) {
  const guest = getGuest(episode.guestId);
  return [
    episode.title,
    episode.description,
    episode.summary,
    guest?.name,
    guest?.role,
    ...episode.tags,
    ...episode.transcript.map((entry) => entry.text),
  ]
    .filter(Boolean)
    .join(" ");
}

export function filterEpisodes(episodes: Episode[], filters: EpisodeFilters) {
  const query = filters.query?.trim();

  const filtered = episodes.filter((episode) => {
    const topicMatch = !filters.topic || episode.topicIds.includes(filters.topic);
    const guestMatch = !filters.guest || episode.guestId === filters.guest;
    const seasonMatch = !filters.season || String(episode.season) === filters.season;
    const queryMatch = !query || includes(episodeSearchText(episode), query);
    const durationMatch =
      !filters.duration ||
      (episode.duration !== null &&
        ((filters.duration === "short" && episode.duration < 2700) ||
          (filters.duration === "medium" && episode.duration >= 2700 && episode.duration <= 3200) ||
          (filters.duration === "long" && episode.duration > 3200)));
    const popularityMatch =
      !filters.popularity ||
      (filters.popularity === "popular" && episode.popularity >= 85) ||
      (filters.popularity === "hidden-gems" && episode.popularity < 85);

    return topicMatch && guestMatch && seasonMatch && queryMatch && durationMatch && popularityMatch;
  });

  return filtered.sort((a, b) => {
    if (filters.date === "oldest") {
      return dateValue(a.publishedAt) - dateValue(b.publishedAt);
    }

    if (filters.popularity === "popular") {
      return b.popularity - a.popularity;
    }

    return dateValue(b.publishedAt) - dateValue(a.publishedAt);
  });
}

function dateValue(value: string | null) {
  return value ? new Date(value).getTime() : 0;
}

export function relatedEpisodes(episode: Episode, episodes: Episode[], limit = 3) {
  return episodes
    .filter((candidate) => candidate.id !== episode.id)
    .map((candidate) => ({
      episode: candidate,
      score:
        candidate.topicIds.filter((topic) => episode.topicIds.includes(topic)).length * 3 +
        candidate.tags.filter((tag) => episode.tags.includes(tag)).length +
        (candidate.guestId === episode.guestId ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score || b.episode.popularity - a.episode.popularity)
    .slice(0, limit)
    .map(({ episode }) => episode);
}
