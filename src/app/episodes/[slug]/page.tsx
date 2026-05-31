import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { ChapterList } from "@/components/episodes/chapter-list";
import { EpisodeActions } from "@/components/episodes/episode-actions";
import { EpisodeCard } from "@/components/episodes/episode-card";
import { ShareButtons } from "@/components/episodes/share-buttons";
import { TranscriptViewer } from "@/components/transcript/transcript-viewer";
import { Badge } from "@/components/ui/badge";
import { episodes, getEpisode, getGuest, getTopic, siteConfig } from "@/content/site";
import { formatDate, formatDuration } from "@/lib/format";
import { relatedEpisodes } from "@/lib/search";
import { absoluteUrl } from "@/lib/urls";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return episodes.map((episode) => ({ slug: episode.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const episode = getEpisode(slug);

  if (!episode) {
    return {};
  }

  return {
    title: episode.title,
    description: episode.description,
    openGraph: {
      title: episode.title,
      description: episode.description,
      type: "article",
      url: absoluteUrl(`/episodes/${episode.slug}`),
      images: [{ url: episode.coverImage, width: 1024, height: 1024 }],
    },
  };
}

export default async function EpisodePage({ params }: PageProps) {
  const { slug } = await params;
  const episode = getEpisode(slug);

  if (!episode) {
    notFound();
  }

  const guest = getGuest(episode.guestId);
  const related = relatedEpisodes(episode, episodes);
  const url = absoluteUrl(`/episodes/${episode.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    name: episode.title,
    description: episode.description,
    url,
    datePublished: episode.publishedAt ?? undefined,
    duration: episode.duration === null ? undefined : `PT${episode.duration}S`,
    associatedMedia: episode.audioUrl
      ? {
          "@type": "MediaObject",
          contentUrl: episode.audioUrl,
        }
      : undefined,
    partOfSeries: {
      "@type": "PodcastSeries",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="section-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative aspect-square overflow-hidden rounded-lg">
          <Image src={episode.coverImage} alt="" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap gap-2">
            {episode.badges.map((badge) => (
              <Badge key={badge}>{badge}</Badge>
            ))}
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">{episode.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{episode.description}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span>{episode.publishedAt === null ? "Launching soon" : formatDate(episode.publishedAt)}</span>
            <span>{episode.duration === null ? "Duration TBD" : formatDuration(episode.duration)}</span>
            <span>Season {episode.season} / Episode {episode.episodeNumber}</span>
          </div>
          <div className="mt-7">
            <EpisodeActions episode={episode} queue={episodes} />
          </div>
          <div className="mt-5">
            <ShareButtons title={episode.title} text={episode.summary} url={url} />
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <aside className="space-y-6">
          <div className="glass-panel rounded-lg p-5">
            <h2 className="text-xl font-semibold">Chapters</h2>
            <ChapterList episode={episode} queue={episodes} />
          </div>

          {guest ? (
            <div className="glass-panel rounded-lg p-5">
              <div className="flex items-start gap-4">
                <Image src={guest.avatar} alt="" width={72} height={72} className="size-[72px] rounded-lg object-cover" />
                <div>
                  <h2 className="text-xl font-semibold">{guest.name}</h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{guest.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{guest.bio}</p>
              <Link href="/guests" className="mt-4 inline-flex text-sm font-medium hover:underline">
                View guests
              </Link>
            </div>
          ) : null}

          <div className="glass-panel rounded-lg p-5">
            <h2 className="text-xl font-semibold">Resources</h2>
            <div className="mt-4 space-y-3">
              {episode.resources.map((resource) => (
                resource.url ? (
                  <a
                    key={resource.title}
                    className="flex items-center justify-between gap-3 rounded-md bg-muted p-3 text-sm hover:bg-muted/70"
                    href={resource.url}
                  >
                    <span>{resource.title}</span>
                    <ExternalLink className="size-4" />
                  </a>
                ) : (
                  <div key={resource.title} className="rounded-md bg-muted p-3 text-sm">
                    {resource.title}
                  </div>
                )
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-lg p-5">
            <h2 className="text-xl font-semibold">Topics</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {episode.topicIds.map((topicId) => {
                const topic = getTopic(topicId);
                return topic ? (
                  <Link key={topic.id} href={`/topics?topic=${topic.slug}`}>
                    <Badge>{topic.name}</Badge>
                  </Link>
                ) : null;
              })}
            </div>
          </div>
        </aside>

        <TranscriptViewer episode={episode} queue={episodes} />
      </section>

      <section className="section-shell">
        <h2 className="text-3xl font-semibold">Related episodes</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {related.map((item) => (
            <EpisodeCard key={item.id} episode={item} queue={episodes} />
          ))}
        </div>
      </section>
    </>
  );
}
