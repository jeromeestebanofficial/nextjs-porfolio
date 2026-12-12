import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONTACT_EMAIL } from "../../site";

function trimmed(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function readRequiredEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid contact details." }, { status: 400 });
  }

  const fields = payload as Record<string, unknown>;
  const [category, date, time, name, email, phone, extraInfo] = [
    fields.category, fields.date, fields.time, fields.name, fields.email, fields.phone, fields.extraInfo,
  ].map(trimmed);

  if (!category || !date || !time || !name || !email) {
    return NextResponse.json(
      { error: "Category, date, time, name, and email are required." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL;

  try {
    const host = readRequiredEnv("SMTP_HOST");
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = String(process.env.SMTP_SECURE || "false") === "true";
    const user = readRequiredEnv("SMTP_USER");
    const pass = readRequiredEnv("SMTP_PASS");
    const fromEmail = process.env.SMTP_FROM_EMAIL || user;

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });

    const parsedDate = new Date(date);
    const safeDateLabel = Number.isNaN(parsedDate.getTime()) ? date : parsedDate.toISOString().slice(0, 10);
    const safeTimeLabel = time;

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `Service Request: ${category} - ${name}`,
      text: [
        `Category: ${category}`,
        `Date: ${safeDateLabel}`,
        `Time: ${safeTimeLabel}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        "",
        "Additional information:",
        extraInfo || "None provided",
      ].join("\n"),
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111;">
          <h2 style="margin-bottom:8px;">New Service Request</h2>
          <p><strong>Category:</strong> ${escapeHtml(category)}</p>
          <p><strong>Date:</strong> ${escapeHtml(safeDateLabel)}</p>
          <p><strong>Time:</strong> ${escapeHtml(safeTimeLabel)}</p>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
          <p style="margin-top:16px;"><strong>Additional information:</strong></p>
          <p style="white-space:pre-wrap;">${escapeHtml(extraInfo || "None provided")}</p>
        </div>
      `,
    });

    await transporter.sendMail({
      from: fromEmail,
      to: email,
      subject: "Request received",
      text: [
        `Hi ${name || "there"},`,
        "",
        "Thanks for reaching out — I’ve received your service request and will get back to you shortly.",
        "",
        `Category: ${category}`,
        `Requested date: ${safeDateLabel}`,
        `Requested time: ${safeTimeLabel}`,
        "",
        "— Jerome",
      ].join("\n"),
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111;">
          <p>Hi ${escapeHtml(name || "there")},</p>
          <p>
            Thanks for reaching out — I’ve received your service request and will get back to you shortly.
          </p>
          <p><strong>Category:</strong> ${escapeHtml(category)}</p>
          <p><strong>Requested date:</strong> ${escapeHtml(safeDateLabel)}</p>
          <p><strong>Requested time:</strong> ${escapeHtml(safeTimeLabel)}</p>
          <p style="margin-top:18px;">— Jerome</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact delivery failed", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
