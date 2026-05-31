import type { Metadata } from "next";
import { PricingCard } from "@/components/membership/pricing-card";
import { Badge } from "@/components/ui/badge";
import { membershipTiers } from "@/content/site";

export const metadata: Metadata = {
  title: "Membership",
  description: "Explore Purpose Intel free and premium membership tiers.",
};

const faqs = [
  {
    question: "Is checkout live?",
    answer: "This build includes an environment-ready checkout stub. Add Stripe keys later to connect real billing.",
  },
  {
    question: "What do premium notes include?",
    answer: "Each note turns the episode into prompts, checklists, and a short field experiment.",
  },
  {
    question: "Can I keep listening for free?",
    answer: "Yes. Public episodes, playlists, transcripts, and the RSS feed remain available.",
  },
];

export default function MembershipPage() {
  return (
    <>
      <section className="section-shell pb-8">
        <Badge>Membership</Badge>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">Deeper tools for a more purposeful life.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          Start with the public archive or become a premium member for companion notes, worksheets, and member salons.
        </p>
      </section>

      <section className="section-shell grid gap-5 pt-0 md:grid-cols-2">
        {membershipTiers.map((tier) => (
          <PricingCard key={tier.id} tier={tier} />
        ))}
      </section>

      <section className="section-shell">
        <h2 className="text-3xl font-semibold">FAQ</h2>
        <div className="mt-6 grid gap-4">
          {faqs.map((faq) => (
            <article key={faq.question} className="glass-panel rounded-lg p-5">
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
