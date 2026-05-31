import { getGuest, getPublishedAudioEpisodes, siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/urls";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const items = getPublishedAudioEpisodes()
    .map((episode) => {
      const guest = getGuest(episode.guestId);
      const url = absoluteUrl(`/episodes/${episode.slug}`);
      const audioUrl = episode.audioUrl;

      if (!audioUrl || !episode.publishedAt || episode.duration === null) {
        return "";
      }

      return `
        <item>
          <title>${escapeXml(episode.title)}</title>
          <description>${escapeXml(episode.description)}</description>
          <link>${url}</link>
          <guid>${url}</guid>
          <pubDate>${new Date(episode.publishedAt).toUTCString()}</pubDate>
          <itunes:author>${escapeXml(guest?.name ?? siteConfig.name)}</itunes:author>
          <itunes:duration>${episode.duration}</itunes:duration>
          <enclosure url="${escapeXml(audioUrl)}" length="0" type="audio/mpeg" />
        </item>`;
    })
    .join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd">
      <channel>
        <title>${escapeXml(siteConfig.name)}</title>
        <description>${escapeXml(siteConfig.description)}</description>
        <link>${siteConfig.url}</link>
        <language>en-us</language>
        <itunes:author>${escapeXml(siteConfig.name)}</itunes:author>
        <itunes:summary>${escapeXml(siteConfig.description)}</itunes:summary>
        <itunes:image href="${absoluteUrl("/assets/brand/purposeintel_podcast_cover.png")}" />
        ${items}
      </channel>
    </rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
