"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Bookmark, ListPlus, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAudio } from "@/components/audio/audio-provider";
import { useLocalStorageSet } from "@/hooks/use-local-storage-set";
import { useToast } from "@/components/providers/toast-provider";
import type { Episode } from "@/content/types";
import { cn } from "@/lib/utils";

export function EpisodeActions({ episode, queue }: { episode: Episode; queue: Episode[] }) {
  const searchParams = useSearchParams();
  const requestedTime = useMemo(() => Number(searchParams.get("t") ?? 0), [searchParams]);
  const { playEpisode } = useAudio();
  const saved = useLocalStorageSet("purpose-intel-saved");
  const listenLater = useLocalStorageSet("purpose-intel-listen-later");
  const { notify } = useToast();
  const hasAudio = Boolean(episode.audioUrl);

  useEffect(() => {
    if (requestedTime > 0 && hasAudio) {
      playEpisode(episode, queue, requestedTime);
    }
  }, [episode, hasAudio, playEpisode, queue, requestedTime]);

  return (
    <div className="flex flex-wrap gap-2">
      {hasAudio ? (
        <Button onClick={() => playEpisode(episode, queue, requestedTime > 0 ? requestedTime : undefined)}>
          <Play className="size-4" />
          Play episode
        </Button>
      ) : (
        <Button disabled variant="outline">
          Launching soon
        </Button>
      )}
      <Button
        variant="outline"
        onClick={() => {
          saved.toggle(episode.slug);
          notify({ title: saved.valueSet.has(episode.slug) ? "Removed from saved" : "Saved episode", tone: "success" });
        }}
      >
        <Bookmark className={cn("size-4", saved.valueSet.has(episode.slug) && "fill-current")} />
        Save
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          listenLater.toggle(episode.slug);
          notify({
            title: listenLater.valueSet.has(episode.slug) ? "Removed from Listen Later" : "Added to Listen Later",
            tone: "success",
          });
        }}
      >
        <ListPlus className={cn("size-4", listenLater.valueSet.has(episode.slug) && "text-cyan-500")} />
        Listen later
      </Button>
    </div>
  );
}
