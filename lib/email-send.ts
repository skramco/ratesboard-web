import { createHash } from "crypto";
import { NextResponse } from "next/server";
import type { CreateEmailOptions, Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/constants";
import { isEmailAddress } from "@/lib/contact";

// Shared by the contact and investor sign up routes.

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

/** A per-route, in-memory limit of 5 requests per IP every 15 minutes. */
export function createRateLimiter() {
  const hits = new Map<string, number[]>();
  return function allowRequest(ip: string): boolean {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
    if (recent.length >= MAX_REQUESTS) {
      hits.set(ip, recent);
      return false;
    }
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) {
      for (const [key, stamps] of hits) {
        if (stamps.every((timestamp) => now - timestamp >= WINDOW_MS)) hits.delete(key);
      }
    }
    return true;
  };
}

export function respond(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export function clientIp(request: Request): string {
  const netlifyIp = request.headers.get("x-nf-client-connection-ip")?.trim();
  if (netlifyIp) return netlifyIp.slice(0, 128);
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 128);
  }
  return "unknown";
}

export function resolveFrom(value: string | undefined): string {
  const fallback = `Ratesboard <${CONTACT_EMAIL}>`;
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return fallback;
  if (/[\r\n]/.test(trimmed)) {
    console.error("CONTACT_FROM_EMAIL is invalid; using the default from address");
    return fallback;
  }
  const named = trimmed.match(/^(.*)<([^<>]+)>\s*$/);
  const email = (named ? named[2] : trimmed).trim();
  if (!isEmailAddress(email)) {
    console.error("CONTACT_FROM_EMAIL is invalid; using the default from address");
    return fallback;
  }
  if (named) {
    const name = named[1].trim().replace(/^"|"$/g, "");
    return name ? `${name} <${email}>` : `Ratesboard <${email}>`;
  }
  return `Ratesboard <${email}>`;
}

export function resolveTo(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (trimmed && !/[\r\n]/.test(trimmed) && isEmailAddress(trimmed)) return trimmed;
  if (trimmed) console.error("CONTACT_TO_EMAIL is invalid; using the default recipient");
  return CONTACT_EMAIL;
}

// Resend rejects a reused idempotency key when the payload differs
// (invalid_idempotent_request). The internal email carries a "Received" time,
// so the key must cover the exact payload, not just the form fields. Identical
// resends (retries, double-clicks in the same minute) still dedupe.
export function payloadKey(payload: CreateEmailOptions): string {
  return createHash("sha256").update(JSON.stringify(payload)).digest("hex").slice(0, 40);
}

export type SendError = { message: string; name?: string; statusCode?: number | null };

// Resend error messages describe the request (domain, key, quota), not the
// lender, so they are safe to log and are what's needed to diagnose a failure.
export function describeSendError(error: SendError): string {
  const status = error.statusCode ? ` (${error.statusCode})` : "";
  const name = error.name ?? "error";
  return `${name}${status}: ${error.message}`.slice(0, 500);
}

export async function sendWithRetry(
  resend: Resend,
  input: { payload: CreateEmailOptions; idempotencyKey: string },
): Promise<{ error?: SendError }> {
  let lastError: SendError | undefined;
  const maxAttempts = 3;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    try {
      const { error } = await resend.emails.send(input.payload, {
        idempotencyKey: input.idempotencyKey,
      });
      if (!error) return {};
      lastError = error;
      const status = error.statusCode ?? 0;
      const doNotRetry =
        error.name === "validation_error" ||
        error.name === "invalid_idempotent_request" ||
        error.name === "invalid_idempotency_key" ||
        error.name === "missing_api_key" ||
        error.name === "invalid_api_key" ||
        error.name === "restricted_api_key" ||
        error.name === "invalid_from_address" ||
        error.name === "monthly_quota_exceeded" ||
        error.name === "daily_quota_exceeded";
      const retryable =
        error.name === "concurrent_idempotent_requests" ||
        (!doNotRetry && (status === 429 || status >= 500));
      if (!retryable || attempt === maxAttempts - 1) return { error };
    } catch (error) {
      lastError =
        error instanceof Error
          ? { name: error.name, message: error.message }
          : { message: "Unknown error" };
      if (attempt === maxAttempts - 1) return { error: lastError };
    }
    await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt));
  }
  return { error: lastError ?? { message: "Error" } };
}
