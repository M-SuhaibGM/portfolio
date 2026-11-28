import { NextResponse } from "next/server";
import { contactSchema, fieldErrors } from "@/lib/contactSchema";

// Needs RESEND_API_KEY. CONTACT_TO_EMAIL (inbox) and CONTACT_FROM_EMAIL (a sender on a domain verified
// in Resend) are optional; the defaults only deliver to the Resend account owner (Resend's sandbox).
const TO = process.env.CONTACT_TO_EMAIL || "mmsohaib617@gmail.com";
const FROM = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: the form has a hidden "website" field that only bots fill in. Pretend it worked.
  if (body?.website) return NextResponse.json({ success: true });

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form.", fields: fieldErrors(parsed.error) }, { status: 400 });
  }
  const { name, email, message } = parsed.data;

  if (!process.env.RESEND_API_KEY) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return NextResponse.json({ error: "Email isn't configured yet." }, { status: 500 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email, // hitting Reply answers the visitor
        subject: `Portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
        html: `
          <div style="font-family: sans-serif;">
            <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
            <p>${escapeHtml(message).replace(/\r?\n/g, "<br />")}</p>
          </div>`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error:", res.status, await res.text());
      return NextResponse.json({ error: "Couldn't send your message. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resend request failed:", error);
    return NextResponse.json({ error: "Couldn't send your message. Please try again." }, { status: 502 });
  }
}
