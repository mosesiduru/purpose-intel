import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { aboutContent, hostBio } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "About the Purpose Intel mission, vision, and host.",
};

const sections = [
  { title: "Mission", body: aboutContent.mission },
  { title: "Vision", body: aboutContent.vision },
  { title: "Host", body: hostBio },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center">
          <Badge>About</Badge>
          <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">Faith-rooted intelligence for purposeful living.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{aboutContent.intro}</p>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">{aboutContent.body}</p>
          <p className="mt-5 max-w-2xl font-medium">{aboutContent.close}</p>
        </div>
        <div className="relative min-h-[28rem] overflow-hidden rounded-lg">
          <Image src="/assets/purpose-intel-hero.png" alt="" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="section-shell grid gap-6 md:grid-cols-3">
        {sections.map((section) => (
          <article key={section.title} className="glass-panel rounded-lg p-5">
            <h2 className="text-xl font-semibold">{section.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{section.body}</p>
          </article>
        ))}
      </section>
    </>
  );
}
