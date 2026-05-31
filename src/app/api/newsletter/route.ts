import { NextResponse } from "next/server";
import { siteConfig } from "@/content/site";
import { newsletterSchema } from "@/lib/forms";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as unknown;
  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid newsletter request." }, { status: 400 });
  }

  return NextResponse.json({
    message: siteConfig.newsletter.success,
  });
}
