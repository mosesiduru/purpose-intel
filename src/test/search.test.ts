import { describe, expect, it } from "vitest";
import { episodes } from "@/content/site";
import { filterEpisodes, relatedEpisodes } from "@/lib/search";
import { formatTimestamp, parseTimestamp } from "@/lib/format";

describe("episode discovery", () => {
  it("searches title, tags, and guest metadata", () => {
    const result = filterEpisodes(episodes, { query: "obedience" });
    expect(result.some((episode) => episode.slug === "obedience-accelerates-destiny")).toBe(true);
  });

  it("filters by topic and does not treat TBD durations as matches", () => {
    const result = filterEpisodes(episodes, { topic: "purpose", duration: "long" });
    expect(result).toHaveLength(0);
  });

  it("finds related episodes without returning the source episode", () => {
    const source = episodes[0];
    const related = relatedEpisodes(source, episodes);
    expect(related).toHaveLength(2);
    expect(related.some((episode) => episode.id === source.id)).toBe(false);
  });
});

describe("timestamp formatting", () => {
  it("formats and parses minute timestamps", () => {
    expect(formatTimestamp(82)).toBe("01:22");
    expect(parseTimestamp("01:22")).toBe(82);
  });

  it("formats and parses hour timestamps", () => {
    expect(formatTimestamp(3725)).toBe("01:02:05");
    expect(parseTimestamp("01:02:05")).toBe(3725);
  });
});
