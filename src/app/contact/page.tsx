import type { Metadata } from "next";
import Link from "next/link";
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
          Guest ideas, collaboration inquiries, membership questions, and listener notes should start with the contact form.
        </p>
        {siteConfig.contactEmail ? <p className="mt-6 text-sm text-muted-foreground">{siteConfig.contactEmail}</p> : null}
        <Link className="mt-6 inline-flex text-sm font-medium text-primary hover:underline" href="https://wa.link/53kjq9">
          Message on WhatsApp
        </Link>
      </div>
      <ContactForm />
    </section>
  );
}
