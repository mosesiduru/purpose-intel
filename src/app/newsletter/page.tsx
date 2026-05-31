import type { Metadata } from "next";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Join Intel Notes, the Purpose Intel newsletter waitlist.",
};

export default function NewsletterPage() {
  return (
    <section className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <Badge>Newsletter</Badge>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">{siteConfig.newsletter.cta}</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
          Join the waitlist for {siteConfig.newsletter.name}. The first issue will go live after launch content is ready.
        </p>
      </div>
      <div className="glass-panel rounded-lg p-6">
        <NewsletterForm />
      </div>
    </section>
  );
}
