import { Resend } from "resend";
import type { CreateEmailOptions } from "resend";
import {
  RATE_LIMIT_MESSAGE,
  SEND_FAILURE_MESSAGE,
  VALIDATION_MESSAGE,
  parseContactRequest,
} from "@/lib/contact";
import {
  clientIp,
  createRateLimiter,
  describeSendError,
  payloadKey,
  resolveFrom,
  resolveTo,
  respond,
  sendWithRetry,
} from "@/lib/email-send";
import { CONFIRMATION_SUBJECT, confirmationEmail, internalEmail, internalSubject } from "@/lib/contact-email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowRequest = createRateLimiter();

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return respond({ ok: false, error: VALIDATION_MESSAGE }, 400);
  }

  const parsed = parseContactRequest(body);
  if (!parsed.ok) {
    return respond({ ok: false, error: VALIDATION_MESSAGE, fields: parsed.fields }, 400);
  }

  if (parsed.honeypot) {
    return respond({ ok: true });
  }

  const ip = clientIp(request);
  if (!allowRequest(ip)) {
    return respond({ ok: false, error: RATE_LIMIT_MESSAGE }, 429);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("Contact form is missing RESEND_API_KEY");
    return respond({ ok: false, error: SEND_FAILURE_MESSAGE }, 500);
  }

  const from = resolveFrom(process.env.CONTACT_FROM_EMAIL);
  const to = resolveTo(process.env.CONTACT_TO_EMAIL);
  const resend = new Resend(apiKey);

  const internal = internalEmail(parsed.submission);
  const internalPayload: CreateEmailOptions = {
    from,
    to: [to],
    replyTo: parsed.submission.email,
    subject: internalSubject(parsed.submission.company),
    html: internal.html,
    text: internal.text,
  };
  const internalResult = await sendWithRetry(resend, {
    payload: internalPayload,
    idempotencyKey: `contact-internal/${payloadKey(internalPayload)}`,
  });

  if (internalResult.error) {
    console.error("Contact internal email failed", describeSendError(internalResult.error));
    return respond({ ok: false, error: SEND_FAILURE_MESSAGE }, 500);
  }

  const confirmation = confirmationEmail(parsed.submission);
  const confirmationPayload: CreateEmailOptions = {
    from,
    to: [parsed.submission.email],
    subject: CONFIRMATION_SUBJECT,
    html: confirmation.html,
    text: confirmation.text,
  };
  const confirmationResult = await sendWithRetry(resend, {
    payload: confirmationPayload,
    idempotencyKey: `contact-confirm/${payloadKey(confirmationPayload)}`,
  });

  if (confirmationResult.error) {
    console.error("Contact confirmation email failed", describeSendError(confirmationResult.error));
    return respond({ ok: false, error: SEND_FAILURE_MESSAGE }, 500);
  }

  return respond({ ok: true });
}
