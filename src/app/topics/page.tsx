import type { Metadata } from "next";
import Link from "next/link";
import { EpisodeCard } from "@/components/episodes/episode-card";
import { PlaylistCard } from "@/components/episodes/playlist-card";
import { Badge } from "@/components/ui/badge";
import { episodes, playlists, topics } from "@/content/site";

export const metadata: Metadata = {
  title: "Topics and Playlists",
  description: "Browse Purpose Intel by topic and curated playlist.",
};

type PageProps = {
  searchParams?: Promise<{ topic?: string; playlist?: string }>;
};

export default async function TopicsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const activeTopic = topics.find((topic) => topic.slug === params?.topic);
  const activePlaylist = playlists.find((playlist) => playlist.slug === params?.playlist);
  const visibleEpisodes = activePlaylist
    ? episodes.filter((episode) => activePlaylist.episodeSlugs.includes(episode.slug))
    : activeTopic
      ? episodes.filter((episode) => episode.topicIds.includes(activeTopic.id))
      : episodes.slice(0, 6);

  return (
    <>
      <section className="section-shell pb-6">
        <Badge>Topics</Badge>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">Browse by the question you are carrying.</h1>
      </section>

      <section className="section-shell grid gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic) => (
          <Link key={topic.id} href={`/topics?topic=${topic.slug}`} className="glass-panel rounded-lg p-5">
            <div className={`h-1.5 rounded-full bg-gradient-to-r ${topic.color}`} />
            <h2 className="mt-5 text-xl font-semibold">{topic.name}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{topic.description}</p>
          </Link>
        ))}
      </section>

      <section className="section-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Playlists</p>
            <h2 className="mt-3 text-3xl font-semibold">Curated paths</h2>
          </div>
          <Link href="/topics" className="text-sm font-medium hover:underline">
            Clear selection
          </Link>
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>

      <section className="section-shell">
        <h2 className="text-3xl font-semibold">
          {activePlaylist ? activePlaylist.title : activeTopic ? activeTopic.name : "Recommended episodes"}
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleEpisodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} queue={visibleEpisodes} />
          ))}
        </div>
      </section>
    </>
  );
}
