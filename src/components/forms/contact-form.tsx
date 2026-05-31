"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/providers/toast-provider";
import { contactSchema } from "@/lib/forms";

export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { notify } = useToast();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const input = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      reason: String(formData.get("reason") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const parsed = contactSchema.safeParse(input);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the form and try again.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Unable to send right now.");
      }

      setSent(true);
      form.reset();
      notify({ title: "Message received", description: data.message, tone: "success" });
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : "Unable to send right now.";
      setError(message);
      notify({ title: "Message failed", description: message, tone: "error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="glass-panel grid gap-4 rounded-lg p-5" onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40" name="name" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email
          <input
            className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40"
            name="email"
            type="email"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        Reason
        <select className="h-11 rounded-md border border-border bg-background px-3 outline-none focus:ring-3 focus:ring-ring/40" name="reason">
          <option value="">Choose one</option>
          <option>Guest inquiry</option>
          <option>Sponsorship</option>
          <option>Membership support</option>
          <option>General note</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Message
        <textarea
          className="min-h-36 rounded-md border border-border bg-background px-3 py-3 outline-none focus:ring-3 focus:ring-ring/40"
          name="message"
        />
      </label>
      <Button className="w-fit" disabled={loading} type="submit">
        <Send className="size-4" />
        {loading ? "Sending..." : "Send message"}
      </Button>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {sent ? <p className="text-sm text-emerald-600 dark:text-emerald-300">Thanks. The mock inbox received your note.</p> : null}
    </form>
  );
}
