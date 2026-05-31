import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/forms";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as unknown;
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid contact request." }, { status: 400 });
  }

  const configuredRecipient = process.env.CONTACT_EMAIL;

  return NextResponse.json({
    message: configuredRecipient
      ? `Thanks, ${parsed.data.name}. Your message is queued for the Purpose Intel team.`
      : `Thanks, ${parsed.data.name}. This mock route captured your ${parsed.data.reason.toLowerCase()} note. Set CONTACT_EMAIL privately to route messages later.`,
  });
}
