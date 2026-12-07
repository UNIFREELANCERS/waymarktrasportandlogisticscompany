import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectToDatabase } from "@/lib/mongodb";
import { Inquiry } from "@/models/inquiry";

export const runtime = "nodejs";

type Payload = {
  type?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  pickup?: unknown;
  destination?: unknown;
  service?: unknown;
  date?: unknown;
  cargo?: unknown;
  message?: unknown;
  website?: unknown;
};

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const within = (value: string, max: number) => value.length <= max;

function allowedRequest(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!allowedRequest(request)) {
    return NextResponse.json({ message: "Request could not be verified." }, { status: 403 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const previous = rateLimit.get(ip);
  if (previous && previous.resetAt > now && previous.count >= 5) {
    return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });
  }
  if (!previous || previous.resetAt <= now) rateLimit.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
  else previous.count += 1;

  let payload: Payload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ message: "Please submit a valid request." }, { status: 400 });
    }
    payload = body as Payload;
  } catch {
    return NextResponse.json({ message: "Please submit a valid request." }, { status: 400 });
  }

  if (text(payload.website)) {
    return NextResponse.json({ message: "Thank you. Your request has been received." });
  }

  const type = text(payload.type);
  const name = text(payload.name);
  const email = text(payload.email);
  const message = text(payload.message);
  const requiredQuoteFields = ["pickup", "destination", "service", "cargo"] as const;
  if (
    !["quote", "contact"].includes(type) ||
    !name ||
    !emailPattern.test(email) ||
    !message ||
    !within(name, 100) ||
    !within(email, 254) ||
    !within(message, 3000)
  ) {
    return NextResponse.json({ message: "Check the required fields and try again." }, { status: 400 });
  }

  const record = {
    type,
    name,
    email,
    phone: text(payload.phone),
    company: text(payload.company),
    pickup: text(payload.pickup),
    destination: text(payload.destination),
    service: text(payload.service),
    date: text(payload.date),
    cargo: text(payload.cargo),
    message,
  };
  const limits: Record<string, number> = {
    phone: 40, company: 120, pickup: 180, destination: 180, service: 80, date: 10, cargo: 2000,
  };
  if (Object.entries(limits).some(([field, max]) => !within(record[field as keyof typeof record], max))) {
    return NextResponse.json({ message: "One or more fields are too long." }, { status: 400 });
  }
  if (type === "quote" && requiredQuoteFields.some((field) => !record[field])) {
    return NextResponse.json({ message: "Please complete the shipment details for your quote." }, { status: 400 });
  }
  if (record.date && !/^\d{4}-\d{2}-\d{2}$/.test(record.date)) {
    return NextResponse.json({ message: "Enter a valid preferred date." }, { status: 400 });
  }
  if (record.date) {
    const [year, month, day] = record.date.split("-").map(Number);
    const parsedDate = new Date(Date.UTC(year, month - 1, day));
    if (
      parsedDate.getUTCFullYear() !== year ||
      parsedDate.getUTCMonth() !== month - 1 ||
      parsedDate.getUTCDate() !== day
    ) {
      return NextResponse.json({ message: "Enter a valid preferred date." }, { status: 400 });
    }
  }

  try {
    await connectToDatabase();
    await Inquiry.create(record);
    if (process.env.SMTP_HOST && process.env.COMPANY_EMAIL) {
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: process.env.SMTP_USER
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
          : undefined,
      });
      try {
        await transporter.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER || process.env.COMPANY_EMAIL,
          to: process.env.COMPANY_EMAIL,
          replyTo: email,
          subject: `${type === "quote" ? "Quote request" : "Website enquiry"} — ${name}`,
          text: Object.entries(record).map(([key, value]) => `${key}: ${value || "—"}`).join("\n"),
        });
      } catch (error) {
        console.error("Inquiry saved, but email notification failed:", error);
        return NextResponse.json(
          { message: "Your request was saved, but the team email notification failed. Please contact us directly if you need a prompt response." },
          { status: 201 },
        );
      }
    }
    return NextResponse.json({ message: "Thanks — your request has been received. We’ll be in touch." }, { status: 201 });
  } catch (error) {
    console.error("Unable to save inquiry:", error);
    return NextResponse.json({ message: "We couldn’t process your request right now. Please try again shortly." }, { status: 503 });
  }
}
