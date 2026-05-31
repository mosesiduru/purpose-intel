"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/providers/toast-provider";
import type { MembershipTier } from "@/content/types";
import { cn } from "@/lib/utils";

export function PricingCard({ tier }: { tier: MembershipTier }) {
  const [loading, setLoading] = useState(false);
  const { notify } = useToast();

  async function startCheckout() {
    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier: tier.id }),
      });
      const data = (await response.json()) as { message?: string; checkoutUrl?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Checkout is unavailable.");
      }

      notify({
        title: "Waitlist mode",
        description: data.message ?? "Stripe can be connected with environment variables.",
        tone: "success",
      });
    } catch (error) {
      notify({
        title: "Waitlist unavailable",
        description: error instanceof Error ? error.message : "Try again later.",
        tone: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <article className={cn("glass-panel rounded-lg p-6", tier.highlighted && "border-primary/50 bg-primary/5")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">{tier.name}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{tier.description}</p>
        </div>
        {tier.highlighted ? (
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">Best value</span>
        ) : null}
      </div>
      <p className="mt-6">
        <span className="text-4xl font-semibold">{tier.price}</span>
        <span className="text-sm text-muted-foreground"> / {tier.cadence}</span>
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <Check className="size-4 text-emerald-500" />
            {feature}
          </li>
        ))}
      </ul>
      <Button className="mt-7 w-full" disabled={loading} onClick={startCheckout} variant={tier.highlighted ? "default" : "outline"}>
        {loading ? "Joining..." : tier.cta}
      </Button>
    </article>
  );
}
