import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Escape user-supplied text before interpolating it into the HTML body
const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Strip CR/LF so user input can't inject mail headers via the subject line
const singleLine = (value) => String(value ?? "").replace(/[\r\n]+/g, " ").trim();

export async function POST(req) {
  try {
    const { email, subject, message } = await req.json();

    const safeEmail = escapeHtml(singleLine(email));
    const safeSubject = escapeHtml(singleLine(subject));
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");

    // 1. Create a transporter (The connection to your email service)
    const transporter = nodemailer.createTransport({
      service: "gmail", // Use your provider (gmail, outlook, etc.)
      auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS, // Your App Password
      },
    });

    // 2. Define the mail options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "mmsohaib617@gmail.com",
      subject: singleLine(subject),
      // Using 'html' instead of 'react' component
      html: `
        <div style="font-family: sans-serif;">
          <h1>${safeSubject}</h1>
          <p>Thank you for contacting us!</p>
          <p><strong>From:</strong> ${safeEmail}</p>
          <p><strong>New message submitted:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    };

    // 3. Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Nodemailer error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
