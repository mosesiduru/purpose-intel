import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/forms";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as unknown;
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid contact request." }, { status: 400 });
  }

  return NextResponse.json({
    message: `Thanks, ${parsed.data.name}. This mock route captured your ${parsed.data.reason.toLowerCase()} note.`,
  });
}
