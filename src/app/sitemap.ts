import type { MetadataRoute } from "next";
import { episodes, guests, topics } from "@/content/site";
import { absoluteUrl } from "@/lib/urls";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/episodes", "/about", "/guests", "/topics", "/newsletter", "/membership", "/contact"].map((path) => ({
    url: absoluteUrl(path || "/"),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const episodeRoutes = episodes.map((episode) => ({
    url: absoluteUrl(`/episodes/${episode.slug}`),
    lastModified: episode.publishedAt ? new Date(episode.publishedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const topicRoutes = topics.map((topic) => ({
    url: absoluteUrl(`/topics?topic=${topic.slug}`),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const guestRoutes = guests.map((guest) => ({
    url: absoluteUrl(`/guests#${guest.slug}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...episodeRoutes, ...topicRoutes, ...guestRoutes];
}
