import { Resend } from "resend";
import type { CreateEmailOptions } from "resend";
import { RATE_LIMIT_MESSAGE, SEND_FAILURE_MESSAGE, VALIDATION_MESSAGE } from "@/lib/contact";
import { escapeHtml, subjectFragment } from "@/lib/contact-email";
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
import { INVESTOR_THANK_YOU_SUBJECT, investorThankYouEmail } from "@/lib/investor-email";
import { investorRows, parseInvestorRequest } from "@/lib/investor-signup";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowRequest = createRateLimiter();

// Sends an internal notification to the team inbox (Reply-To set to the
// investor), then a thank-you email to the investor, as the contact form does.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return respond({ ok: false, error: VALIDATION_MESSAGE }, 400);
  }

  const parsed = parseInvestorRequest(body);
  if (!parsed.ok) {
    return respond({ ok: false, error: VALIDATION_MESSAGE, fields: parsed.fields }, 400);
  }
  if (parsed.honeypot) return respond({ ok: true });

  if (!allowRequest(clientIp(request))) {
    return respond({ ok: false, error: RATE_LIMIT_MESSAGE }, 429);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("Investor sign up is missing RESEND_API_KEY");
    return respond({ ok: false, error: SEND_FAILURE_MESSAGE }, 500);
  }

  const submission = parsed.submission;
  const rows = investorRows(submission);
  const received = new Date().toISOString();

  const text = [
    `New correspondent investor sign up: ${submission.company}`,
    "",
    "Submitted from ratesboard.com/investors.",
    `Received ${received}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Reply to this email to reach the investor.",
  ].join("\n");

  const html = `<!DOCTYPE html><html lang="en"><body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#031e48;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;">
<tr><td style="padding:20px 24px;border-bottom:1px solid #e2e8f0;">
<p style="margin:0;font-size:12px;font-weight:bold;letter-spacing:.06em;text-transform:uppercase;color:#1468f9;">Investor sign up</p>
<h1 style="margin:6px 0 0;font-size:20px;">${escapeHtml(submission.company)}</h1>
<p style="margin:6px 0 0;font-size:13px;color:#475569;">Submitted from ratesboard.com/investors. Received ${escapeHtml(received)}.</p>
</td></tr>
<tr><td style="padding:8px 24px 20px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="padding:8px 12px 8px 0;border-bottom:1px solid #f1f5f9;color:#475569;vertical-align:top;width:38%;">${escapeHtml(label)}</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;vertical-align:top;">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:16px 0 0;font-size:13px;color:#475569;">Reply to this email to reach the investor.</p>
</td></tr></table></body></html>`;

  const payload: CreateEmailOptions = {
    from: resolveFrom(process.env.CONTACT_FROM_EMAIL),
    to: [resolveTo(process.env.CONTACT_TO_EMAIL)],
    replyTo: submission.email,
    subject: `New Ratesboard investor sign up: ${subjectFragment(submission.company)}`,
    html,
    text,
  };

  const resend = new Resend(apiKey);
  const result = await sendWithRetry(resend, {
    payload,
    idempotencyKey: `investor-signup/${payloadKey(payload)}`,
  });

  if (result.error) {
    console.error("Investor sign up email failed", describeSendError(result.error));
    return respond({ ok: false, error: SEND_FAILURE_MESSAGE }, 500);
  }

  const thanks = investorThankYouEmail(submission);
  const thanksPayload: CreateEmailOptions = {
    from: payload.from,
    to: [submission.email],
    subject: INVESTOR_THANK_YOU_SUBJECT,
    html: thanks.html,
    text: thanks.text,
  };
  const thanksResult = await sendWithRetry(resend, {
    payload: thanksPayload,
    idempotencyKey: `investor-thanks/${payloadKey(thanksPayload)}`,
  });

  if (thanksResult.error) {
    console.error("Investor thank-you email failed", describeSendError(thanksResult.error));
    return respond({ ok: false, error: SEND_FAILURE_MESSAGE }, 500);
  }

  return respond({ ok: true });
}
