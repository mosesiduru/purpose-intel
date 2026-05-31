import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "About the Purpose Intel podcast and editorial promise.",
};

const principles = [
  "Useful intelligence over vague inspiration.",
  "Practices that respect pressure, fatigue, and ordinary time.",
  "A premium listening experience with transcripts, chapters, and resources.",
];

export default function AboutPage() {
  return (
    <>
      <section className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center">
          <Badge>About</Badge>
          <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">A podcast for deliberate people living real lives.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{siteConfig.description}</p>
        </div>
        <div className="relative min-h-[28rem] overflow-hidden rounded-lg">
          <Image src="/assets/purpose-intel-hero.png" alt="" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="section-shell grid gap-6 md:grid-cols-3">
        {principles.map((principle) => (
          <article key={principle} className="glass-panel rounded-lg p-5">
            <h2 className="text-xl font-semibold">{principle}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Every episode is edited for clarity, paired with transcript data, and grounded in a practice you can revisit.
            </p>
          </article>
        ))}
      </section>
    </>
  );
}
