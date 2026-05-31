import Link from "next/link";
import { ArrowRight, Layers3 } from "lucide-react";
import type { Playlist } from "@/content/types";
import { episodes } from "@/content/site";

export function PlaylistCard({ playlist }: { playlist: Playlist }) {
  const count = playlist.episodeSlugs.length;
  const firstEpisode = episodes.find((episode) => episode.slug === playlist.episodeSlugs[0]);

  return (
    <article className="glass-panel rounded-lg p-5">
      <div className={`h-1.5 rounded-full bg-gradient-to-r ${playlist.accent}`} />
      <div className="mt-5 flex items-start gap-3">
        <span className="grid size-10 place-items-center rounded-md bg-muted">
          <Layers3 className="size-5" />
        </span>
        <div>
          <h2 className="text-xl font-semibold">{playlist.title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{playlist.description}</p>
        </div>
      </div>
      <p className="mt-5 text-sm text-muted-foreground">
        {count} episodes{firstEpisode ? ` / starts with ${firstEpisode.title}` : ""}
      </p>
      <Link href={`/topics?playlist=${playlist.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium hover:underline">
        Open playlist
        <ArrowRight className="size-4" />
      </Link>
    </article>
  );
}
