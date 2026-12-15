import {
  LENDER_CONFIRMATION_HTML,
  LENDER_FOOTER_HTML,
  LENDER_FOOTER_TEXT,
  SITE_URL,
  escapeHtml,
} from "@/lib/contact-email";
import { investorRows, type InvestorSubmission } from "@/lib/investor-signup";

// The investor thank-you email reuses the lender confirmation layout (navy
// header with the hosted ratesboard.com logo, card, footer) and swaps in the
// investor copy and rows, so both emails stay visually identical.

export const INVESTOR_THANK_YOU_SUBJECT = "Thank you for joining Ratesboard";

const FONT = "font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;";

const NEXT_STEPS = [
  "We reply within one business day to set a short call.",
  "You send your guides, matrices, lock policy and a current rate sheet.",
  "We build your setup, and you review it against your own sheet.",
  "You choose your sellers and go live.",
];

function intro(company: string): string {
  return `Thank you for signing ${company} up as a correspondent investor. We are truly grateful you are giving us the chance to put your pricing, guidelines and lock policy in front of your sellers, and we will work hard to make it pay off for you.`;
}

const CLOSING = "Joining is free, and nothing goes live until you have reviewed it. A copy of what you sent is below for your records.";

function row(label: string, value: string): string {
  const html = escapeHtml(value).replace(/\n/g, "<br>");
  return `
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;${FONT}font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">${escapeHtml(label)}</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;${FONT}font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">${html}</td>
              </tr>`;
}

function swap(template: string, from: string | RegExp, to: string): string {
  const next = template.replace(from, () => to);
  if (next === template) throw new Error(`Investor email template is out of date: ${String(from).slice(0, 60)}`);
  return next;
}

export function investorThankYouEmail(submission: InvestorSubmission): { html: string; text: string } {
  const name = escapeHtml(singleLine(submission.fullName));
  const company = escapeHtml(singleLine(submission.company));
  const paragraph = (text: string, last = false) =>
    `<p class="t-body" style="margin:0 0 ${last ? 28 : 16}px 0;${FONT}font-size:16px;line-height:26px;font-weight:400;color:#33415C;">${text}</p>`;
  const steps = `<ol class="t-body" style="margin:0 0 16px 0;padding:0 0 0 22px;${FONT}font-size:16px;line-height:26px;font-weight:400;color:#33415C;">${NEXT_STEPS.map(
    (step) => `<li style="margin:0 0 6px 0;">${escapeHtml(step)}</li>`,
  ).join("")}</ol>`;
  const nextHeading = `<p class="t-head" style="margin:0 0 8px 0;${FONT}font-size:16px;line-height:24px;font-weight:800;color:#031E48;">What happens next</p>`;

  let html = LENDER_CONFIRMATION_HTML;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${INVESTOR_THANK_YOU_SUBJECT}</title>`);
  html = swap(html, /<!-- Subject: [^>]*-->/, `<!-- Subject: ${INVESTOR_THANK_YOU_SUBJECT} -->`);
  html = swap(html, /<!-- Preheader \(hidden text below\): [^>]*-->/, "<!-- Preheader (hidden text below): Thank you. Here is what happens next. -->");
  html = swap(html, /mso-hide:all;">[^&<]*&zwnj;/, 'mso-hide:all;">Thank you. Here is what happens next.&zwnj;');
  html = swap(html, 'color:#1468F9;">Thank you</td></tr>', 'color:#1468F9;">Welcome</td></tr>');
  html = swap(html, 'color:#031E48;">Thank you for reaching out</td></tr>', `color:#031E48;">${INVESTOR_THANK_YOU_SUBJECT}</td></tr>`);
  html = swap(
    html,
    /<p class="t-body" style="margin:0 0 28px 0;[^"]*">[^<]*<\/p>/,
    paragraph(intro(company)) + nextHeading + steps + paragraph(CLOSING, true),
  );
  html = swap(html, 'color:#031E48;">Your submission</td></tr>', 'color:#031E48;">Your sign up</td></tr>');
  // Replace every lender row in the summary card with the investor rows.
  html = swap(
    html,
    /(\s*<tr>\s*<td class="lbl stack"[\s\S]*?<\/tr>)+(?=\s*<\/table>)/,
    rowsForInvestor(submission).map(([label, value]) => row(label, value)).join(""),
  );

  const values: Record<string, string> = {
    name,
    site_url: escapeHtml(SITE_URL),
    SENTINEL_REQUIRED_FOOTER: LENDER_FOOTER_HTML.replaceAll(
      "the Ratesboard contact form",
      "the Ratesboard investor sign up form",
    ),
  };
  html = html.replace(/\{\{([A-Za-z0-9_]+)\}\}/g, (match, key: string) => values[key] ?? match);

  const text = [
    INVESTOR_THANK_YOU_SUBJECT,
    "",
    `Hi ${singleLine(submission.fullName)},`,
    "",
    intro(singleLine(submission.company)),
    "",
    "What happens next:",
    ...NEXT_STEPS.map((step, i) => `${i + 1}. ${step}`),
    "",
    CLOSING,
    "",
    ...rowsForInvestor(submission).map(([label, value]) => `${label}: ${value}`),
    "",
    `Visit Ratesboard: ${SITE_URL}`,
    "",
    LENDER_FOOTER_TEXT.replaceAll("the Ratesboard contact form", "the Ratesboard investor sign up form"),
  ].join("\n");

  return { html, text };
}

function rowsForInvestor(submission: InvestorSubmission): Array<[string, string]> {
  return investorRows(submission).map(([label, value]) => [label === "How they buy" ? "How you buy" : label, value]);
}

function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}
