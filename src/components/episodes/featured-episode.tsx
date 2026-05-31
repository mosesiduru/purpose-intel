"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAudio } from "@/components/audio/audio-provider";
import type { Episode } from "@/content/types";
import { getGuest } from "@/content/site";
import { formatDate, formatDuration } from "@/lib/format";
import { cn } from "@/lib/utils";

export function FeaturedEpisode({ episode, queue }: { episode: Episode; queue: Episode[] }) {
  const guest = getGuest(episode.guestId);
  const { playEpisode } = useAudio();
  const hasAudio = Boolean(episode.audioUrl);

  return (
    <section className="section-shell">
      <div className="grid gap-8 rounded-lg border border-white/10 bg-foreground text-background shadow-2xl md:grid-cols-[0.9fr_1.1fr] dark:bg-white dark:text-slate-950">
        <div className="relative min-h-[22rem] overflow-hidden rounded-l-lg">
          <Image src={episode.coverImage} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <Badge className="w-fit border-background/20 bg-background/10 text-background dark:text-slate-950">Featured episode</Badge>
          <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">{episode.title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 opacity-78">{episode.description}</p>
          <p className="mt-4 text-sm opacity-70">
            {guest?.name} / {episode.publishedAt === null ? "Launching soon" : formatDate(episode.publishedAt)} /{" "}
            {episode.duration === null ? "TBD" : formatDuration(episode.duration)}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {hasAudio ? (
              <Button onClick={() => playEpisode(episode, queue)} variant="secondary">
                <Play className="size-4" />
                Play featured
              </Button>
            ) : (
              <Button disabled variant="secondary">
                Launching soon
              </Button>
            )}
            <Link
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-background/30 bg-transparent text-background hover:bg-background/10 dark:border-slate-950/30 dark:text-slate-950",
              )}
              href={`/episodes/${episode.slug}`}
            >
              View episode
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
