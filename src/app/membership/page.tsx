import type { Metadata } from "next";
import { PricingCard } from "@/components/membership/pricing-card";
import { Badge } from "@/components/ui/badge";
import { membershipTiers } from "@/content/site";

export const metadata: Metadata = {
  title: "Membership",
  description: "Join the Purpose Intel membership waitlist.",
};

const faqs = [
  {
    question: "Is checkout live?",
    answer: "No. Membership is in waitlist mode and Stripe checkout is not publicly enabled yet.",
  },
  {
    question: "What will membership include?",
    answer: "Future member resources may include deeper reflections, practical frameworks, and early access to Purpose Intel material.",
  },
  {
    question: "How do I join now?",
    answer: "Use the waitlist button. Pricing and checkout will be announced later.",
  },
];

export default function MembershipPage() {
  return (
    <>
      <section className="section-shell pb-8">
        <Badge>Membership</Badge>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">Join the Purpose Intel waitlist.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          Pricing is coming soon. Join now for updates when Purpose Intel membership resources begin rolling out.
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
