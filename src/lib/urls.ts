import { siteConfig } from "@/content/site";

export function absoluteUrl(path: string) {
  const base = siteConfig.url.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;

  return `${base}${normalized}`;
}

export function episodeUrl(slug: string) {
  return `/episodes/${slug}`;
}

export function timestampUrl(slug: string, seconds: number) {
  return `${episodeUrl(slug)}?t=${Math.max(0, Math.floor(seconds))}`;
}
