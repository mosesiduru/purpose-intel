"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { EpisodeCard } from "@/components/episodes/episode-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import type { Episode } from "@/content/types";
import { guests, topics } from "@/content/site";
import { filterEpisodes, type EpisodeFilters } from "@/lib/search";

export function SearchAndFilters({ episodes }: { episodes: Episode[] }) {
  const [filters, setFilters] = useState<EpisodeFilters>({ date: "newest" });
  const results = useMemo(() => filterEpisodes(episodes, filters), [episodes, filters]);

  function update<K extends keyof EpisodeFilters>(key: K, value: EpisodeFilters[K]) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function reset() {
    setFilters({ date: "newest" });
  }

  return (
    <div className="section-shell">
      <div className="glass-panel rounded-lg p-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <SlidersHorizontal className="size-4" />
          Search and filters
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <label className="grid gap-2 text-sm">
            Search
            <input
              className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40"
              onChange={(event) => update("query", event.target.value)}
              placeholder="Title, guest, tag, transcript"
              value={filters.query ?? ""}
            />
          </label>
          <label className="grid gap-2 text-sm">
            Topic
            <select
              className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40"
              onChange={(event) => update("topic", event.target.value)}
              value={filters.topic ?? ""}
            >
              <option value="">All topics</option>
              {topics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm">
            Guest
            <select
              className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40"
              onChange={(event) => update("guest", event.target.value)}
              value={filters.guest ?? ""}
            >
              <option value="">All guests</option>
              {guests.map((guest) => (
                <option key={guest.id} value={guest.id}>
                  {guest.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm">
            Season
            <select
              className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40"
              onChange={(event) => update("season", event.target.value)}
              value={filters.season ?? ""}
            >
              <option value="">All seasons</option>
              <option value="1">Season 1</option>
            </select>
          </label>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-4">
          <label className="grid gap-2 text-sm">
            Duration
            <select
              className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40"
              onChange={(event) => update("duration", event.target.value as EpisodeFilters["duration"])}
              value={filters.duration ?? ""}
            >
              <option value="">Any length</option>
              <option value="short">Under 45 minutes</option>
              <option value="medium">45 to 53 minutes</option>
              <option value="long">Over 53 minutes</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm">
            Date
            <select
              className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40"
              onChange={(event) => update("date", event.target.value as EpisodeFilters["date"])}
              value={filters.date ?? ""}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm">
            Popularity
            <select
              className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40"
              onChange={(event) => update("popularity", event.target.value as EpisodeFilters["popularity"])}
              value={filters.popularity ?? ""}
            >
              <option value="">All</option>
              <option value="popular">Popular</option>
              <option value="hidden-gems">Hidden gems</option>
            </select>
          </label>
          <div className="flex items-end">
            <Button className="w-full" variant="outline" onClick={reset}>
              <X className="size-4" />
              Reset
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">{results.length} episodes</h2>
        <p className="text-sm text-muted-foreground">Search covers title, guest, tags, and transcript text.</p>
      </div>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} queue={results} />
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <EmptyState title="No episodes found" description="Clear a filter or try a broader search term." />
        </div>
      )}
    </div>
  );
}
