import { NextResponse } from "next/server";
import { z } from "zod";
import { membershipTiers } from "@/content/site";

const checkoutSchema = z.object({
  tier: z.string().min(1),
});

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as unknown;
  const parsed = checkoutSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Choose a membership tier." }, { status: 400 });
  }

  const tier = membershipTiers.find((item) => item.id === parsed.data.tier);

  if (!tier) {
    return NextResponse.json({ message: "Unknown membership tier." }, { status: 404 });
  }

  const hasStripeConfig = Boolean(process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

  return NextResponse.json({
    checkoutUrl: hasStripeConfig ? "/api/checkout/stripe-session-placeholder" : null,
    message: hasStripeConfig
      ? `Stripe environment variables are present for the ${tier.name} tier. Replace this stub with a real Checkout Session.`
      : `Checkout for ${tier.name} is mocked. Add Stripe keys and a price ID to enable billing.`,
  });
}
