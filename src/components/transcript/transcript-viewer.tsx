"use client";

import { useMemo, useState } from "react";
import { Copy, Play, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAudio } from "@/components/audio/audio-provider";
import { useToast } from "@/components/providers/toast-provider";
import type { Episode } from "@/content/types";
import { formatTimestamp } from "@/lib/format";
import { timestampUrl } from "@/lib/urls";
import { cn } from "@/lib/utils";

export function TranscriptViewer({ episode, queue }: { episode: Episode; queue: Episode[] }) {
  const [query, setQuery] = useState("");
  const { currentEpisode, currentTime, playEpisode } = useAudio();
  const { notify } = useToast();
  const normalized = query.trim().toLowerCase();

  const entries = useMemo(() => {
    if (!normalized) {
      return episode.transcript;
    }

    return episode.transcript.filter((entry) => entry.text.toLowerCase().includes(normalized) || entry.speaker.toLowerCase().includes(normalized));
  }, [episode.transcript, normalized]);

  async function copyQuote(text: string, start: number) {
    const quote = `"${text}"\n${window.location.origin}${timestampUrl(episode.slug, start)}`;
    await navigator.clipboard.writeText(quote);
    notify({ title: "Quote copied", tone: "success" });
  }

  return (
    <section className="glass-panel rounded-lg p-5" id="transcript">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge>Transcript</Badge>
          <h2 className="mt-3 text-2xl font-semibold">Read with timestamps</h2>
        </div>
        <label className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            className="h-11 w-full rounded-md border border-border bg-background pl-10 pr-3 text-sm outline-none focus:ring-3 focus:ring-ring/40"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search transcript"
            value={query}
          />
        </label>
      </div>

      <div className="mt-6 space-y-3">
        {entries.map((entry) => {
          const active = currentEpisode?.id === episode.id && currentTime >= entry.start && currentTime < entry.end;
          return (
            <article
              key={entry.id}
              className={cn(
                "rounded-lg border border-border bg-background/60 p-4 transition",
                active && "border-cyan-400 bg-cyan-400/10",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 hover:underline dark:text-cyan-200"
                  onClick={() => playEpisode(episode, queue, entry.start)}
                  type="button"
                >
                  <Play className="size-3.5" />
                  {formatTimestamp(entry.start)}
                </button>
                <Button aria-label="Copy quote" variant="ghost" size="icon-sm" onClick={() => copyQuote(entry.text, entry.start)}>
                  <Copy className="size-4" />
                </Button>
              </div>
              <p className="mt-3 text-sm font-medium">{entry.speaker}</p>
              <p className="mt-2 leading-7 text-muted-foreground">{entry.text}</p>
            </article>
          );
        })}
      </div>

      {entries.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          {episode.transcript.length === 0 ? "Transcript coming soon." : "No transcript paragraphs match that search."}
        </div>
      ) : null}
    </section>
  );
}
