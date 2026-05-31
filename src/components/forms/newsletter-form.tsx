"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/providers/toast-provider";
import { siteConfig } from "@/content/site";
import { newsletterSchema } from "@/lib/forms";

type NewsletterFormProps = {
  compact?: boolean;
};

export function NewsletterForm({ compact = false }: NewsletterFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { notify } = useToast();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const input = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
    };
    const parsed = newsletterSchema.safeParse(input);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the form and try again.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Unable to subscribe right now.");
      }

      setSuccess(true);
      form.reset();
      notify({ title: "You're on the list", description: data.message, tone: "success" });
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : "Unable to subscribe right now.";
      setError(message);
      notify({ title: "Subscription failed", description: message, tone: "error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={compact ? "grid gap-3 sm:grid-cols-[1fr_auto]" : "grid gap-4"} onSubmit={onSubmit}>
      {!compact ? (
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input
            className="h-11 rounded-md border border-border bg-background px-3 text-sm outline-none focus:ring-3 focus:ring-ring/40"
            name="name"
            placeholder="Your name"
            type="text"
          />
        </label>
      ) : null}
      <label className="grid gap-2 text-sm font-medium">
        {!compact ? "Email" : <span className="sr-only">Email</span>}
        <input
          className="h-11 rounded-md border border-border bg-background px-3 text-sm outline-none focus:ring-3 focus:ring-ring/40"
          name="email"
          placeholder="you@example.com"
          type="email"
        />
      </label>
      <Button disabled={loading} type="submit">
        <Send className="size-4" />
        {loading ? "Joining..." : "Join"}
      </Button>
      {error ? <p className="text-sm text-destructive sm:col-span-2">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-600 dark:text-emerald-300 sm:col-span-2">{siteConfig.newsletter.success}</p> : null}
    </form>
  );
}
