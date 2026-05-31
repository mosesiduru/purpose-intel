import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Play, Sparkles } from "lucide-react";
import { EpisodeCard } from "@/components/episodes/episode-card";
import { FeaturedEpisode } from "@/components/episodes/featured-episode";
import { PlaylistCard } from "@/components/episodes/playlist-card";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { aboutContent, episodes, launchPost, playlists, siteConfig, topics } from "@/content/site";
import { cn } from "@/lib/utils";

export default function Home() {
  const featured = episodes[0];
  const popular = [...episodes].sort((a, b) => b.popularity - a.popularity).slice(0, 3);
  const latest = episodes.slice(1, 5);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/assets/brand/purposeintel_podcast_cover.png`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative min-h-[84svh] overflow-hidden">
        <Image
          src="/assets/purpose-intel-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/76 to-slate-950/20" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
        <div className="relative mx-auto flex min-h-[84svh] max-w-7xl items-center px-4 pb-20 pt-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <Badge className="border-white/20 bg-white/10 text-white">Faith-rooted media</Badge>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] sm:text-7xl">{siteConfig.name}</h1>
            <p className="mt-5 text-xl leading-8 text-white/82 sm:text-2xl">{siteConfig.tagline}</p>
            <p className="mt-3 text-sm font-medium text-white/70">{siteConfig.byline}</p>
            <p className="mt-5 max-w-2xl leading-7 text-white/70">{siteConfig.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className={cn(buttonVariants({ size: "lg" }), "h-11")} href="/episodes">
                <Play className="size-4" />
                Explore episodes
              </Link>
              <Link
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 border-white/30 bg-white/5 text-white hover:bg-white/12",
                )}
                href="/membership"
              >
                Join waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FeaturedEpisode episode={featured} queue={episodes} />

      <section className="section-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Launching soon</p>
              <h2 className="mt-3 text-3xl font-semibold">Opening episodes</h2>
            </div>
            <Link className="inline-flex items-center gap-2 text-sm font-medium hover:underline" href="/episodes">
              All episodes
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {latest.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} queue={episodes} compact />
            ))}
          </div>
        </div>

        <aside className="glass-panel rounded-lg p-5">
          <p className="eyebrow">Start here</p>
          <div className="mt-5 space-y-4">
            {popular.map((episode, index) => (
              <Link key={episode.id} href={`/episodes/${episode.slug}`} className="flex gap-4 rounded-md p-2 hover:bg-muted">
                <span className="text-3xl font-semibold text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-medium">{episode.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{episode.summary}</span>
                </span>
              </Link>
            ))}
          </div>
        </aside>
      </section>

      <section className="section-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Topics</p>
            <h2 className="mt-3 text-3xl font-semibold">Browse by purpose domain</h2>
          </div>
          <Link href="/topics" className="inline-flex items-center gap-2 text-sm font-medium hover:underline">
            View playlists
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <Link key={topic.id} href={`/topics?topic=${topic.slug}`} className="glass-panel rounded-lg p-5 transition hover:-translate-y-1">
              <div className={`h-1.5 rounded-full bg-gradient-to-r ${topic.color}`} />
              <h3 className="mt-5 text-xl font-semibold">{topic.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{topic.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-5 lg:grid-cols-3">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>

      <section className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Mission</p>
          <h2 className="mt-3 text-3xl font-semibold">Clear thinking for God-given purpose</h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{aboutContent.mission}</p>
        </div>
        <div className="grid gap-4">
          <article className="glass-panel rounded-lg p-5">
            <h3 className="text-xl font-semibold">Vision</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{aboutContent.vision}</p>
          </article>
          <article className="glass-panel rounded-lg p-5">
            <h3 className="text-xl font-semibold">{launchPost.title}</h3>
            <p className="mt-3 whitespace-pre-line text-lg font-semibold leading-8">{launchPost.text}</p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{launchPost.caption}</p>
            <p className="mt-4 text-sm font-medium">{launchPost.reflection}</p>
          </article>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-8 rounded-lg border border-border bg-muted/40 p-6 md:grid-cols-[1fr_1fr] md:p-8">
          <div>
            <Badge tone="amber">
              <Sparkles className="mr-1 size-3.5" />
              Membership
            </Badge>
            <h2 className="mt-4 text-3xl font-semibold">Join the Purpose Intel waitlist</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Membership is in waitlist mode while Purpose Intel prepares future resources, reflections, frameworks, and deeper material.
            </p>
            <Link href="/membership" className="mt-5 inline-flex items-center gap-2 text-sm font-medium hover:underline">
              Join waitlist
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="glass-panel rounded-lg p-5">
            <div className="flex items-center gap-3">
              <Mail className="size-5" />
              <h3 className="text-xl font-semibold">{siteConfig.newsletter.name}</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{siteConfig.newsletter.cta}</p>
            <div className="mt-5">
              <NewsletterForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
