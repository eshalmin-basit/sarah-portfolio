import { NextResponse } from "next/server";

/**
 * Contact form endpoint.
 *
 * Set these in `.env.local` to enable delivery (Resend — free tier is plenty):
 *   RESEND_API_KEY=re_xxx
 *   CONTACT_TO=you@example.com
 *   CONTACT_FROM=Sarah OS <onboarding@resend.dev>
 *
 * Without them the route reports a clear error rather than silently dropping mail.
 */

interface Payload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length > 5000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM ?? "Sarah OS <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return NextResponse.json(
      { error: "Email delivery isn't configured yet. Please reach out via the links instead." },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  });

  if (!res.ok) {
    /* Surface the provider's own reason server-side. The most common failure
       here is Resend's free-tier rule: the shared `onboarding@resend.dev`
       sender may only deliver to the address that owns the Resend account, so
       a CONTACT_TO belonging to anyone else is rejected outright. Logging the
       real message turns that from a silent dead end into a five-second fix. */
    const detail = await res.text().catch(() => "");
    console.error("[contact] Resend rejected the send:", res.status, detail);

    return NextResponse.json(
      {
        error: "Couldn't send the message right now. Please use the links instead.",
        ...(process.env.NODE_ENV !== "production" ? { detail } : {}),
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
