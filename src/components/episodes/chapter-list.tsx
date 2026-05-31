"use client";

import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAudio } from "@/components/audio/audio-provider";
import type { Episode } from "@/content/types";
import { formatTimestamp } from "@/lib/format";

export function ChapterList({ episode, queue }: { episode: Episode; queue: Episode[] }) {
  const { playEpisode } = useAudio();
  const hasAudio = Boolean(episode.audioUrl);

  return (
    <div className="mt-4 space-y-2">
      {episode.chapters.map((chapter) => (
        <Button
          key={chapter.start}
          className="w-full justify-start"
          disabled={!hasAudio}
          variant="outline"
          size="sm"
          onClick={() => playEpisode(episode, queue, chapter.start)}
        >
          <Play className="size-3.5" />
          {formatTimestamp(chapter.start)} / {chapter.title}
        </Button>
      ))}
    </div>
  );
}
