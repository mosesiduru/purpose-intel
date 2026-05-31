import type { Metadata } from "next";
import { SearchAndFilters } from "@/components/episodes/search-and-filters";
import { episodes, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Episodes",
  description: "Search and filter the Purpose Intel episode library.",
};

export default function EpisodesPage() {
  return (
    <>
      <section className="section-shell pb-6">
        <p className="eyebrow">Episode library</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">Listen with context, chapters, and transcripts.</h1>
        <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">{siteConfig.description}</p>
      </section>
      <SearchAndFilters episodes={episodes} />
    </>
  );
}
