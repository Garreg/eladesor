import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Resend } from "resend";
import {
  errorMessage,
  fieldsFromFormData,
  fieldsFromUnknown,
  hasErrors,
  limitedMessage,
  oneLine,
  submissionKey,
  unconfiguredMessage,
  validateEnquiry,
  type EnquiryFields,
  type EnquiryResult,
} from "@/lib/enquiry";

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function tooMany(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "local";
  return request.headers.get("x-real-ip") ?? "local";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wantsJson(request: NextRequest): boolean {
  return (request.headers.get("content-type") ?? "").includes("application/json");
}

function htmlPage(title: string, message: string, status: number): Response {
  const document = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)}</title></head><body style="margin:0;background:#090b0d;color:#f4f2ec;font-family:Georgia,serif"><main style="max-width:36rem;margin:0 auto;padding:4rem 1.25rem"><p style="letter-spacing:.14em;font-size:.85rem">ELADESOR</p><h1 style="font-weight:500;font-size:2rem">${escapeHtml(title)}</h1><p style="line-height:1.6;font-size:1.05rem">${escapeHtml(message)}</p><p><a style="color:#8eefe6" href="/">Back to Eladesor</a></p></main></body></html>`;
  return new Response(document, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function respond(request: NextRequest, result: EnquiryResult, status: number): Response {
  if (!wantsJson(request)) {
    const title = result.ok ? "Enquiry sent" : "Enquiry not sent";
    const message = result.ok
      ? "Your enquiry is with the group."
      : result.status === "invalid"
        ? Object.values(result.errors).join(" ")
        : result.message;
    return htmlPage(title, message, result.ok ? 200 : status);
  }
  return NextResponse.json(result, {
    status: result.ok ? 200 : status,
    headers: { "cache-control": "no-store" },
  });
}

function deliveryConfig(): { key: string; to: string; from: string } | null {
  const key = process.env.RESEND_API_KEY?.trim() ?? "";
  const to = process.env.CONTACT_TO_EMAIL?.trim() ?? "";
  const from = process.env.CONTACT_FROM_EMAIL?.trim() ?? "";
  if (!key || !to.includes("@") || !from.includes("@")) return null;
  return { key, to, from };
}

async function readFields(request: NextRequest): Promise<EnquiryFields | Response> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > 20_000) {
    return respond(request, { ok: false, status: "error", message: "Not sent. That message is too large." }, 413);
  }
  if (wantsJson(request)) {
    const raw = await request.text();
    if (raw.length > 20_000) {
      return respond(request, { ok: false, status: "error", message: "Not sent. That message is too large." }, 413);
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") {
        return respond(request, { ok: false, status: "error", message: errorMessage }, 400);
      }
      return fieldsFromUnknown(parsed as Record<string, unknown>);
    } catch {
      return respond(request, { ok: false, status: "error", message: errorMessage }, 400);
    }
  }
  const form = await request.formData();
  return fieldsFromFormData(form);
}

export async function POST(request: NextRequest) {
  const fieldsOrResponse = await readFields(request);
  if (fieldsOrResponse instanceof Response) return fieldsOrResponse;
  const fields = fieldsOrResponse;

  if (tooMany(clientKey(request))) {
    return respond(request, { ok: false, status: "limited", message: limitedMessage }, 429);
  }

  if (fields.leaveBlank.trim()) {
    return respond(request, { ok: true, status: "sent" }, 200);
  }

  const errors = validateEnquiry(fields);
  if (hasErrors(errors)) {
    return respond(request, { ok: false, status: "invalid", errors }, 400);
  }

  const delivery = deliveryConfig();
  if (!delivery) {
    return respond(request, { ok: false, status: "unconfigured", message: unconfiguredMessage }, 200);
  }

  const resend = new Resend(delivery.key);
  const organisation = oneLine(fields.organisation);
  const { error } = await resend.emails.send(
    {
      from: delivery.from,
      to: [delivery.to],
      replyTo: oneLine(fields.email),
      subject: `Eladesor enquiry from ${oneLine(fields.name).slice(0, 80)}`,
      text: [
        `Name: ${oneLine(fields.name)}`,
        `Email: ${oneLine(fields.email)}`,
        `Organisation: ${organisation || "Not given"}`,
        "",
        fields.message.trim(),
      ].join("\n"),
    },
    { idempotencyKey: submissionKey(fields.submissionId) },
  );

  if (error) {
    return respond(request, { ok: false, status: "error", message: errorMessage }, 502);
  }

  return respond(request, { ok: true, status: "sent" }, 200);
}
