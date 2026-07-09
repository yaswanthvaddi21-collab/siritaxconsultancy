import { NextResponse } from "next/server";
import type { ContactFormValues } from "@/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s-]{7,15}$/;

/** Server-side validation mirroring the client form. */
function validate(body: Partial<ContactFormValues>): string[] {
  const errors: string[] = [];
  if (!body.name || body.name.trim().length < 2) errors.push("name");
  if (!body.email || !EMAIL_RE.test(body.email)) errors.push("email");
  if (!body.phone || !PHONE_RE.test(body.phone.trim())) errors.push("phone");
  if (!body.message || body.message.trim().length < 10) errors.push("message");
  return errors;
}

/**
 * Contact / lead intake endpoint.
 *
 * Validates the submission server-side and acknowledges receipt. Wire this up
 * to your email provider or CRM (e.g. Resend, Nodemailer, a Google Sheet, or a
 * webhook) to actually deliver leads — the shape is intentionally provider-
 * agnostic so integration is a single function call below.
 */
export async function POST(request: Request) {
  let body: Partial<ContactFormValues>;

  try {
    body = (await request.json()) as Partial<ContactFormValues>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const errors = validate(body);
  if (errors.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", fields: errors },
      { status: 422 },
    );
  }

  // TODO: deliver the lead (email / CRM / webhook). Kept side-effect-free here.
  // e.g. await sendLeadEmail(body as ContactFormValues);

  return NextResponse.json({ ok: true, message: "Message received" }, { status: 200 });
}
