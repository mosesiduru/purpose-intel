import { NextResponse } from "next/server";
import { z } from "zod";
import { membershipTiers, siteConfig } from "@/content/site";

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

  return NextResponse.json({
    checkoutUrl: null,
    message: `${tier.name} is in waitlist mode. ${siteConfig.membership.cta}.`,
  });
}
