import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Purpose Intel.",
};

export default function ContactPage() {
  return (
    <section className="section-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <Badge>Contact</Badge>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">Send a thoughtful note.</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
          Guest ideas, sponsorship inquiries, membership questions, and listener notes all land in the same mock inbox.
        </p>
        <p className="mt-6 text-sm text-muted-foreground">{siteConfig.email}</p>
      </div>
      <ContactForm />
    </section>
  );
}
