"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, Clock, Headphones, ListPlus, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAudio } from "@/components/audio/audio-provider";
import { useLocalStorageSet } from "@/hooks/use-local-storage-set";
import { useToast } from "@/components/providers/toast-provider";
import type { Episode } from "@/content/types";
import { getGuest, getTopic } from "@/content/site";
import { formatDate, formatDuration } from "@/lib/format";
import { cn } from "@/lib/utils";

type EpisodeCardProps = {
  episode: Episode;
  queue: Episode[];
  priority?: boolean;
  compact?: boolean;
};

const badgeTones = {
  "Recommended Next": "cyan",
  "Beginner-Friendly": "emerald",
  "Deep Dive": "amber",
  "Coming Soon": "rose",
} as const;

export function EpisodeCard({ episode, queue, priority = false, compact = false }: EpisodeCardProps) {
  const guest = getGuest(episode.guestId);
  const { playEpisode } = useAudio();
  const saved = useLocalStorageSet("purpose-intel-saved");
  const listenLater = useLocalStorageSet("purpose-intel-listen-later");
  const { notify } = useToast();
  const hasAudio = Boolean(episode.audioUrl);

  function toggleSaved() {
    saved.toggle(episode.slug);
    notify({ title: saved.valueSet.has(episode.slug) ? "Removed from saved" : "Saved episode", tone: "success" });
  }

  function toggleListenLater() {
    listenLater.toggle(episode.slug);
    notify({
      title: listenLater.valueSet.has(episode.slug) ? "Removed from Listen Later" : "Added to Listen Later",
      tone: "success",
    });
  }

  return (
    <article className={cn("glass-panel overflow-hidden rounded-lg", compact ? "grid grid-cols-[7rem_1fr]" : "flex flex-col")}>
      <Link href={`/episodes/${episode.slug}`} className={cn("relative block overflow-hidden", compact ? "min-h-full" : "aspect-[1.4]")}>
        <Image
          src={episode.coverImage}
          alt=""
          fill
          priority={priority}
          sizes={compact ? "8rem" : "(min-width: 1024px) 31vw, 100vw"}
          className="object-cover transition duration-500 hover:scale-105"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col p-4">
        <div className="flex flex-wrap gap-2">
          {episode.badges.map((badge) => (
            <Badge key={badge} tone={badgeTones[badge]}>
              {badge}
            </Badge>
          ))}
        </div>

        <Link href={`/episodes/${episode.slug}`} className="mt-3 block">
          <h2 className={cn("font-semibold leading-tight hover:underline", compact ? "text-base" : "text-xl")}>{episode.title}</h2>
        </Link>

        <p className={cn("mt-2 text-sm leading-6 text-muted-foreground", compact && "line-clamp-2")}>{episode.summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span>{guest?.name}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" />
            {episode.duration === null ? "TBD" : formatDuration(episode.duration)}
          </span>
          <span>{episode.publishedAt === null ? "Launching soon" : formatDate(episode.publishedAt)}</span>
        </div>

        {!compact ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {episode.topicIds.map((topicId) => {
              const topic = getTopic(topicId);
              return topic ? (
                <Link
                  key={topic.id}
                  href={`/topics?topic=${topic.slug}`}
                  className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  {topic.name}
                </Link>
              ) : null;
            })}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {hasAudio ? (
            <Button onClick={() => playEpisode(episode, queue)}>
              <Play className="size-4" />
              Play
            </Button>
          ) : (
            <Button disabled variant="outline">
              Coming soon
            </Button>
          )}
          <Button aria-label="Save episode" variant="outline" size="icon" onClick={toggleSaved}>
            <Bookmark className={cn("size-4", saved.valueSet.has(episode.slug) && "fill-current")} />
          </Button>
          <Button aria-label="Listen later" variant="outline" size="icon" onClick={toggleListenLater}>
            <ListPlus className={cn("size-4", listenLater.valueSet.has(episode.slug) && "text-cyan-500")} />
          </Button>
          <Link className="ml-auto inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground" href={`/episodes/${episode.slug}`}>
            <Headphones className="size-4" />
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
