import type { ContactSubmission } from "@/lib/contact";
import { submissionRows } from "@/lib/contact";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function subjectFragment(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

export function internalEmail(submission: ContactSubmission): { html: string; text: string } {
  const content = {
    title: "New Ratesboard demo request",
    intro: ["A lender submitted the Ratesboard contact form. Their answers are below."],
    rows: submissionRows(submission, "internal"),
    closing: [
      "Reply to this email to reach them. This message does not guarantee rates, an approval, or a closing time.",
    ],
  };
  return { html: renderHtml(content), text: renderText(content) };
}

export function confirmationEmail(submission: ContactSubmission): { html: string; text: string } {
  const content = {
    title: "We received your Ratesboard request",
    intro: [
      `Hello ${submission.fullName},`,
      "Thanks for contacting Ratesboard. We received your request and will follow up. Here is a copy of what you submitted.",
    ],
    rows: submissionRows(submission, "lender"),
    closing: ["This message does not guarantee rates, an approval, or a closing time."],
  };
  return { html: renderHtml(content), text: renderText(content) };
}

function renderHtml(input: {
  title: string;
  intro: string[];
  rows: Array<[string, string]>;
  closing: string[];
}): string {
  const intro = input.intro.map((paragraph) => paragraphHtml(paragraph)).join("");
  const closing = input.closing.map((paragraph) => paragraphHtml(paragraph)).join("");
  const rows = input.rows
    .map(
      ([label, value]) =>
        `<tr><th scope="row" align="left" style="padding:8px 16px 8px 0;vertical-align:top;color:#475569;font-size:14px;font-weight:600;">${escapeHtml(label)}</th><td style="padding:8px 0;vertical-align:top;color:#031E48;font-size:14px;line-height:1.5;">${htmlText(value)}</td></tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(input.title)}</title>
</head>
<body style="margin:0;padding:0;background:#f8fafc;">
  <div lang="en" dir="ltr" style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;">
    <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#031E48;">${escapeHtml(input.title)}</h1>
    ${intro}
    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:8px 0 16px;border-collapse:collapse;">
      ${rows}
    </table>
    ${closing}
    <p style="margin:24px 0 0;font-size:14px;color:#475569;">Ratesboard</p>
  </div>
</body>
</html>`;
}

function renderText(input: {
  title: string;
  intro: string[];
  rows: Array<[string, string]>;
  closing: string[];
}): string {
  const details = input.rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  return [input.title, "", ...input.intro, "", details, "", ...input.closing, "", "Ratesboard"].join("\n");
}

function paragraphHtml(value: string): string {
  return `<p style="margin:0 0 16px;font-size:16px;line-height:1.5;color:#031E48;">${htmlText(value)}</p>`;
}

function htmlText(value: string): string {
  return escapeHtml(value.replace(/\r\n/g, "\n").replace(/\r/g, "")).replace(/\n/g, "<br>");
}
