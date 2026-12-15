import type { ContactSubmission } from "@/lib/contact";
import { isEmailAddress } from "@/lib/contact";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip control characters, including CR/LF, from text that goes into a subject. */
export function subjectFragment(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const CONFIRMATION_SUBJECT = "Thank you for reaching out to Ratesboard";

export function internalSubject(company: string): string {
  return `New Ratesboard lender request: ${subjectFragment(company)}`;
}

export const SITE_URL = "https://ratesboard.com";
const SOURCE_LABEL = "Contact form";
const FOOTER_LINK_STYLE = "color:#1468F9;text-decoration:underline;";

export const LENDER_CONFIRMATION_HTML = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>Thank you for reaching out to Ratesboard</title>
<!-- Subject: Thank you for reaching out to Ratesboard -->
<!-- Preheader (hidden text below): Thank you. A copy of your submission is inside. -->
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style type="text/css">
  table, td, p, a, span { font-family: Arial, Helvetica, sans-serif !important; }
  table { border-collapse: collapse; }
</style>
<![endif]-->
<!--[if !mso]><!-->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet" type="text/css">
<!--<![endif]-->
<style type="text/css">
  :root { color-scheme: light dark; supported-color-schemes: light dark; }
  html, body { margin:0 !important; padding:0 !important; width:100% !important; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
  a[x-apple-data-detectors], u + #body a, #MessageViewBody a { color:inherit !important; text-decoration:none !important; font-size:inherit !important; font-family:inherit !important; font-weight:inherit !important; line-height:inherit !important; }
  .val a { color:inherit !important; }

  @media only screen and (max-width:480px) {
    .container { width:100% !important; max-width:100% !important; border-radius:0 !important; }
    .outer-pad { padding:0 !important; }
    .px { padding-left:20px !important; padding-right:20px !important; }
    .h1 { font-size:26px !important; line-height:34px !important; }
    .stack { display:block !important; width:100% !important; box-sizing:border-box !important; text-align:left !important; }
    .lbl { padding:12px 16px 4px 16px !important; border-top:1px solid #E3E9F3 !important; }
    .val { padding:0 16px 14px 16px !important; border-top:0 !important; }
    .meta-r { text-align:left !important; padding-top:0 !important; }
    .btn-wrap { width:100% !important; }
    .btn-a { display:block !important; width:100% !important; min-height:48px !important; }
    .logo { width:200px !important; height:auto !important; }
  }
  @media (prefers-color-scheme: dark) {
.bg-page{background-color:#060E1E !important;}
.bg-card{background-color:#0B1A33 !important;}
.bg-foot{background-color:#08142A !important;border-top-color:#1B2D52 !important;}
.t-head{color:#FFFFFF !important;}
.t-body{color:#C9D4E6 !important;}
.t-muted{color:#9FB0CC !important;}
.t-eyebrow{color:#6EA3FF !important;}
.card-wrap{border-left-color:#24385F !important;border-right-color:#24385F !important;border-bottom-color:#24385F !important;}
.card-title{color:#FFFFFF !important;background-color:#0B1A33 !important;border-bottom-color:#24385F !important;}
.lbl{background-color:#12233F !important;color:#9FB0CC !important;border-top-color:#1B2D52 !important;}
.val{background-color:#0B1A33 !important;color:#F1F5FB !important;border-top-color:#1B2D52 !important;}
.btn-ghost{background-color:#0B1A33 !important;border-color:#6EA3FF !important;color:#8DB8FF !important;}
.meta-strip{background-color:#12233F !important;border-color:#24385F !important;}
.hdr{background-color:#031E48 !important;}
    .val a { color:#F1F5FB !important; }
  }
[data-ogsc] .t-head{color:#FFFFFF !important;}
[data-ogsc] .t-body{color:#C9D4E6 !important;}
[data-ogsc] .t-muted{color:#9FB0CC !important;}
[data-ogsc] .t-eyebrow{color:#6EA3FF !important;}
[data-ogsc] .card-title{color:#FFFFFF !important;}
[data-ogsb] .bg-page{background-color:#060E1E !important;}
[data-ogsb] .bg-card{background-color:#0B1A33 !important;}
[data-ogsb] .bg-foot{background-color:#08142A !important;}
[data-ogsb] .lbl{background-color:#12233F !important;}
[data-ogsb] .val{background-color:#0B1A33 !important;}
[data-ogsb] .btn-ghost{background-color:#0B1A33 !important;}
[data-ogsb] .meta-strip{background-color:#12233F !important;}
[data-ogsb] .hdr{background-color:#031E48 !important;}
</style>
</head>
<body id="body" class="bg-page" bgcolor="#EEF2F8" style="margin:0;padding:0;background-color:#EEF2F8;">
  <!-- Preheader: hidden preview text. The &zwnj;&nbsp; run stops clients pulling body text into the preview. -->
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">Thank you. A copy of your submission is inside.&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;</div>

  <table role="presentation" class="bg-page" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#EEF2F8" style="background-color:#EEF2F8;">
    <tr>
      <td class="outer-pad" align="center" style="padding:32px 12px;">
        <!--[if mso]><table role="presentation" width="600" align="center" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
        <table role="presentation" class="container" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;border-collapse:separate;border-radius:16px;overflow:hidden;">

          <!-- HEADER: navy band. Same in light and dark so the white wordmark always has contrast. -->
          <tr>
            <td class="hdr px" bgcolor="#031E48" align="left" style="padding:28px 32px;background-color:#031E48;">
              <a href="{{site_url}}" target="_blank" style="text-decoration:none;">
                <!-- TO BE HOSTED by the build team at the URL below (see SPEC.md). Alt text is styled as a text wordmark if images are blocked. -->
                <img class="logo" src="https://ratesboard.com/email/ratesboard-logo-white-480.png" width="240" height="38" alt="Ratesboard" style="display:block;width:240px;height:38px;border:0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:26px;line-height:38px;font-weight:800;letter-spacing:-0.02em;color:#FFFFFF;">
              </a>
            </td>
          </tr>
          <tr><td bgcolor="#1468F9" height="4" style="height:4px;line-height:4px;font-size:0;background-color:#1468F9;">&nbsp;</td></tr>

          <!-- BODY -->
          <tr>
            <td class="bg-card px" bgcolor="#FFFFFF" style="padding:40px 32px 36px 32px;background-color:#FFFFFF;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr><td class="t-eyebrow" style="padding:0 0 12px 0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:16px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#1468F9;">Thank you</td></tr>
                <tr><td class="h1 t-head" style="padding:0 0 20px 0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:30px;line-height:38px;font-weight:800;letter-spacing:-0.02em;color:#031E48;">Thank you for reaching out</td></tr>
                <tr><td>
              <p class="t-body" style="margin:0 0 12px 0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:18px;line-height:28px;font-weight:700;color:#031E48;">Hi {{name}},</p>
              <p class="t-body" style="margin:0 0 28px 0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:26px;font-weight:400;color:#33415C;">Thank you for taking the time to tell us about your team. It genuinely means a lot that you are considering Ratesboard. We built it for capital markets and lock desk teams who want to see every basis point, and we would love to show you how it works on your own pricing. Someone from our team will personally reach out shortly. A copy of what you sent is below for your records.</p>
                </td></tr>

                <!-- SUMMARY CARD. Build must HTML-escape every value; convert line breaks in the message to &lt;br&gt; after escaping. -->
                <tr><td>
                  <table role="presentation" class="card-wrap" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border:1px solid #DCE4F0;border-top:4px solid #1468F9;border-radius:12px;border-collapse:separate;overflow:hidden;">
                    <tr><td colspan="2" class="card-title" bgcolor="#FFFFFF" style="padding:18px 20px 16px 20px;background-color:#FFFFFF;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:18px;line-height:24px;font-weight:800;color:#031E48;">Your submission</td></tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Full name</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{name}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Work email</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{email}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Company / lender</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{company}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">NMLS company ID</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{nmls_company_id}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Role</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{role}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Monthly loan volume</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{monthly_volume}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Channels</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{channels}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Current pricing engine / LOS</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{current_engine}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Message</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{message}}</td>
              </tr>
                  </table>
                </td></tr>
                <tr><td style="padding:28px 0 0 0;"><table role="presentation" class="btn-wrap" cellspacing="0" cellpadding="0" border="0" align="left"><tr><td style="border-radius:12px;">
                <!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="{{site_url}}" style="height:48px;v-text-anchor:middle;width:200px;" arcsize="25%" strokecolor="#1468F9" strokeweight="1.5pt" fillcolor="#FFFFFF"><w:anchorlock/><center style="color:#1468F9;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;">Visit Ratesboard</center></v:roundrect><![endif]-->
                <!--[if !mso]><!-- --><a href="{{site_url}}" class="btn-a btn-ghost" target="_blank" style="display:inline-block;min-height:48px;box-sizing:border-box;padding:10px 26px;background-color:#FFFFFF;border:2px solid #1468F9;border-radius:12px;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:700;color:#1468F9;text-decoration:none;text-align:center;">Visit Ratesboard</a><!--<![endif]-->
              </td></tr></table></td></tr>
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td class="bg-foot px" bgcolor="#F8FAFD" style="padding:24px 32px 28px 32px;background-color:#F8FAFD;border-top:1px solid #E3E9F3;">
              <!-- SENTINEL REQUIRED FOOTER: START -->
              <div class="t-muted" style="font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:400;color:#5B6B85;">{{SENTINEL_REQUIRED_FOOTER}}</div>
              <!-- SENTINEL REQUIRED FOOTER: END -->
            </td>
          </tr>
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
`;
const INTERNAL_NOTIFICATION_HTML = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>New Ratesboard lender request</title>
<!-- Subject: New Ratesboard lender request: {{company}} -->
<!-- Preheader (hidden text below): {{name}} from {{company}} submitted the Ratesboard contact form. -->
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style type="text/css">
  table, td, p, a, span { font-family: Arial, Helvetica, sans-serif !important; }
  table { border-collapse: collapse; }
</style>
<![endif]-->
<!--[if !mso]><!-->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet" type="text/css">
<!--<![endif]-->
<style type="text/css">
  :root { color-scheme: light dark; supported-color-schemes: light dark; }
  html, body { margin:0 !important; padding:0 !important; width:100% !important; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
  a[x-apple-data-detectors], u + #body a, #MessageViewBody a { color:inherit !important; text-decoration:none !important; font-size:inherit !important; font-family:inherit !important; font-weight:inherit !important; line-height:inherit !important; }
  .val a { color:inherit !important; }

  @media only screen and (max-width:480px) {
    .container { width:100% !important; max-width:100% !important; border-radius:0 !important; }
    .outer-pad { padding:0 !important; }
    .px { padding-left:20px !important; padding-right:20px !important; }
    .h1 { font-size:26px !important; line-height:34px !important; }
    .stack { display:block !important; width:100% !important; box-sizing:border-box !important; text-align:left !important; }
    .lbl { padding:12px 16px 4px 16px !important; border-top:1px solid #E3E9F3 !important; }
    .val { padding:0 16px 14px 16px !important; border-top:0 !important; }
    .meta-r { text-align:left !important; padding-top:0 !important; }
    .btn-wrap { width:100% !important; }
    .btn-a { display:block !important; width:100% !important; min-height:48px !important; }
    .logo { width:200px !important; height:auto !important; }
  }
  @media (prefers-color-scheme: dark) {
.bg-page{background-color:#060E1E !important;}
.bg-card{background-color:#0B1A33 !important;}
.bg-foot{background-color:#08142A !important;border-top-color:#1B2D52 !important;}
.t-head{color:#FFFFFF !important;}
.t-body{color:#C9D4E6 !important;}
.t-muted{color:#9FB0CC !important;}
.t-eyebrow{color:#6EA3FF !important;}
.card-wrap{border-left-color:#24385F !important;border-right-color:#24385F !important;border-bottom-color:#24385F !important;}
.card-title{color:#FFFFFF !important;background-color:#0B1A33 !important;border-bottom-color:#24385F !important;}
.lbl{background-color:#12233F !important;color:#9FB0CC !important;border-top-color:#1B2D52 !important;}
.val{background-color:#0B1A33 !important;color:#F1F5FB !important;border-top-color:#1B2D52 !important;}
.btn-ghost{background-color:#0B1A33 !important;border-color:#6EA3FF !important;color:#8DB8FF !important;}
.meta-strip{background-color:#12233F !important;border-color:#24385F !important;}
.hdr{background-color:#031E48 !important;}
    .val a { color:#F1F5FB !important; }
  }
[data-ogsc] .t-head{color:#FFFFFF !important;}
[data-ogsc] .t-body{color:#C9D4E6 !important;}
[data-ogsc] .t-muted{color:#9FB0CC !important;}
[data-ogsc] .t-eyebrow{color:#6EA3FF !important;}
[data-ogsc] .card-title{color:#FFFFFF !important;}
[data-ogsb] .bg-page{background-color:#060E1E !important;}
[data-ogsb] .bg-card{background-color:#0B1A33 !important;}
[data-ogsb] .bg-foot{background-color:#08142A !important;}
[data-ogsb] .lbl{background-color:#12233F !important;}
[data-ogsb] .val{background-color:#0B1A33 !important;}
[data-ogsb] .btn-ghost{background-color:#0B1A33 !important;}
[data-ogsb] .meta-strip{background-color:#12233F !important;}
[data-ogsb] .hdr{background-color:#031E48 !important;}
</style>
</head>
<body id="body" class="bg-page" bgcolor="#EEF2F8" style="margin:0;padding:0;background-color:#EEF2F8;">
  <!-- Preheader: hidden preview text. The &zwnj;&nbsp; run stops clients pulling body text into the preview. -->
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">{{name}} from {{company}} submitted the Ratesboard contact form.&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;</div>

  <table role="presentation" class="bg-page" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#EEF2F8" style="background-color:#EEF2F8;">
    <tr>
      <td class="outer-pad" align="center" style="padding:32px 12px;">
        <!--[if mso]><table role="presentation" width="600" align="center" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
        <table role="presentation" class="container" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;border-collapse:separate;border-radius:16px;overflow:hidden;">

          <!-- HEADER: navy band. Same in light and dark so the white wordmark always has contrast. -->
          <tr>
            <td class="hdr px" bgcolor="#031E48" align="left" style="padding:28px 32px;background-color:#031E48;">
              <a href="{{site_url}}" target="_blank" style="text-decoration:none;">
                <!-- TO BE HOSTED by the build team at the URL below (see SPEC.md). Alt text is styled as a text wordmark if images are blocked. -->
                <img class="logo" src="https://ratesboard.com/email/ratesboard-logo-white-480.png" width="240" height="38" alt="Ratesboard" style="display:block;width:240px;height:38px;border:0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:26px;line-height:38px;font-weight:800;letter-spacing:-0.02em;color:#FFFFFF;">
              </a>
            </td>
          </tr>
          <tr><td bgcolor="#1468F9" height="4" style="height:4px;line-height:4px;font-size:0;background-color:#1468F9;">&nbsp;</td></tr>

          <!-- BODY -->
          <tr>
            <td class="bg-card px" bgcolor="#FFFFFF" style="padding:40px 32px 36px 32px;background-color:#FFFFFF;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr><td class="t-eyebrow" style="padding:0 0 12px 0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:16px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#1468F9;">Internal notification</td></tr>
                <tr><td class="h1 t-head" style="padding:0 0 20px 0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:30px;line-height:38px;font-weight:800;letter-spacing:-0.02em;color:#031E48;">New Ratesboard lender request</td></tr>
                <tr><td>
              <p class="t-body" style="margin:0 0 20px 0;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:26px;font-weight:400;color:#33415C;">A lender just submitted the Ratesboard contact form. The full submission is below.</p>
              <table role="presentation" class="meta-strip" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 24px 0;background-color:#F4F7FB;border:1px solid #E3E9F3;border-radius:10px;border-collapse:separate;">
                <tr>
                  <td class="stack t-muted" style="padding:10px 16px 2px 16px;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:13px;line-height:20px;font-weight:500;color:#5B6B85;">Received {{received_at}}</td>
                  <td class="stack t-muted meta-r" align="right" style="padding:10px 16px 2px 16px;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:13px;line-height:20px;font-weight:500;color:#5B6B85;text-align:right;">Source: {{source}}</td>
                </tr>
                <tr><td colspan="2" style="font-size:0;line-height:8px;height:8px;">&nbsp;</td></tr>
              </table>
                </td></tr>

                <!-- SUMMARY CARD. Build must HTML-escape every value; convert line breaks in the message to &lt;br&gt; after escaping. -->
                <tr><td>
                  <table role="presentation" class="card-wrap" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border:1px solid #DCE4F0;border-top:4px solid #1468F9;border-radius:12px;border-collapse:separate;overflow:hidden;">
                    <tr><td colspan="2" class="card-title" bgcolor="#FFFFFF" style="padding:18px 20px 16px 20px;background-color:#FFFFFF;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:18px;line-height:24px;font-weight:800;color:#031E48;">Submission details</td></tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Full name</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{name}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Work email</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{email}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Company / lender</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{company}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">NMLS company ID</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{nmls_company_id}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Role</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{role}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Monthly loan volume</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{monthly_volume}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Channels</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{channels}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Current pricing engine / LOS</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{current_engine}}</td>
              </tr>
              <tr>
                <td class="lbl stack" width="32%" valign="top" bgcolor="#F4F7FB" style="width:32%;padding:14px 16px 14px 20px;background-color:#F4F7FB;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#5B6B85;">Message</td>
                <td class="val stack" valign="top" bgcolor="#FFFFFF" style="padding:12px 20px 12px 16px;background-color:#FFFFFF;border-top:1px solid #E3E9F3;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:600;color:#031E48;word-break:break-word;overflow-wrap:break-word;">{{message}}</td>
              </tr>
                  </table>
                </td></tr>
                <tr><td style="padding:28px 0 0 0;"><table role="presentation" class="btn-wrap" cellspacing="0" cellpadding="0" border="0" align="left"><tr><td bgcolor="#1468F9" style="border-radius:12px;background-color:#1468F9;">
                <!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="mailto:{{email}}" style="height:48px;v-text-anchor:middle;width:200px;" arcsize="25%" stroke="f" fillcolor="#1468F9"><w:anchorlock/><center style="color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;">Reply to lender</center></v:roundrect><![endif]-->
                <!--[if !mso]><!-- --><a href="mailto:{{email}}" class="btn-a" target="_blank" style="display:inline-block;min-height:48px;box-sizing:border-box;padding:12px 28px;background-color:#1468F9;border-radius:12px;font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:16px;line-height:24px;font-weight:700;color:#FFFFFF;text-decoration:none;text-align:center;mso-padding-alt:0;">Reply to lender</a><!--<![endif]-->
              </td></tr></table></td></tr>
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td class="bg-foot px" bgcolor="#F8FAFD" style="padding:24px 32px 28px 32px;background-color:#F8FAFD;border-top:1px solid #E3E9F3;">
              <!-- SENTINEL REQUIRED FOOTER: START -->
              <div class="t-muted" style="font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:400;color:#5B6B85;">{{SENTINEL_REQUIRED_FOOTER}}</div>
              <!-- SENTINEL REQUIRED FOOTER: END -->
            </td>
          </tr>
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
`;

function footerParagraph(body: string, last = false): string {
  const margin = last ? "0" : "0 0 10px 0";
  return `<p class="t-muted" style="margin:${margin};font-family:'Plus Jakarta Sans', Arial, Helvetica, sans-serif;font-size:12px;line-height:18px;font-weight:400;color:#5B6B85;">${body}</p>`;
}

function footerLink(href: string, label: string): string {
  return `<a href="${href}" style="${FOOTER_LINK_STYLE}">${label}</a>`;
}

export const LENDER_FOOTER_HTML = [
  footerParagraph("Ratesboard is a product of Knowe LLC, a Delaware limited liability company."),
  footerParagraph("Knowe LLC, 611 South DuPont Highway, Suite 102, Dover, DE 19901"),
  footerParagraph(
    "This message confirms that we received your inquiry through the Ratesboard contact form. It is not an offer, quote, proposal, or commitment, and it does not create a customer relationship or any obligation for either party.",
  ),
  footerParagraph(
    `If you did not submit this request, reply to this email and we will delete it. This is a one-time service message about your inquiry, not a marketing email. Questions: ${footerLink("mailto:hello@ratesboard.com", "hello@ratesboard.com")}`,
  ),
  footerParagraph(
    `${footerLink("https://ratesboard.com/privacy", "Privacy Policy")} | ${footerLink("https://ratesboard.com/terms", "Terms of Use")}`,
  ),
  footerParagraph(
    "This message and any reply may contain confidential information. If you received it in error, please let us know and delete it.",
    true,
  ),
].join("");

const INTERNAL_FOOTER_HTML = footerParagraph(
  `Internal notification from the Ratesboard contact form. It contains personal information submitted by the sender. Use it only to respond to their inquiry, do not forward it outside Knowe LLC, and delete it when the retention period in the ${footerLink("https://ratesboard.com/privacy", "Privacy Policy")} (about 24 months, to be confirmed) ends.`,
  true,
);

export const LENDER_FOOTER_TEXT = [
  "Ratesboard is a product of Knowe LLC, a Delaware limited liability company.",
  "Knowe LLC, 611 South DuPont Highway, Suite 102, Dover, DE 19901",
  "This message confirms that we received your inquiry through the Ratesboard contact form. It is not an offer, quote, proposal, or commitment, and it does not create a customer relationship or any obligation for either party.",
  "If you did not submit this request, reply to this email and we will delete it. This is a one-time service message about your inquiry, not a marketing email. Questions: hello@ratesboard.com",
  "Privacy Policy (https://ratesboard.com/privacy) | Terms of Use (https://ratesboard.com/terms)",
  "This message and any reply may contain confidential information. If you received it in error, please let us know and delete it.",
].join("\n");

const INTERNAL_FOOTER_TEXT = [
  "Internal notification from the Ratesboard contact form. It contains personal information submitted by the sender. Use it only to respond to their inquiry, do not forward it outside Knowe LLC, and delete it when the retention period in the Privacy Policy (about 24 months, to be confirmed) ends.",
  "Privacy Policy: https://ratesboard.com/privacy",
].join("\n");

export function confirmationEmail(submission: ContactSubmission): { html: string; text: string } {
  const fields = fieldValues(submission);
  return {
    html: renderHtml(LENDER_CONFIRMATION_HTML, fields, LENDER_FOOTER_HTML),
    text: confirmationText(fields),
  };
}

export function internalEmail(
  submission: ContactSubmission,
  receivedAt: Date = new Date(),
): { html: string; text: string } {
  const fields = fieldValues(submission, receivedAt);
  return {
    html: renderHtml(INTERNAL_NOTIFICATION_HTML, fields, INTERNAL_FOOTER_HTML),
    text: internalText(fields),
  };
}

type FieldValues = {
  name: string;
  email: string;
  company: string;
  nmls: string;
  role: string;
  monthlyVolume: string;
  channels: string;
  currentEngine: string;
  message: string;
  receivedAtText: string;
};

function fieldValues(submission: ContactSubmission, receivedAt?: Date): FieldValues {
  return {
    name: singleLine(submission.fullName),
    email: singleLine(submission.email),
    company: singleLine(submission.company),
    nmls: singleLine(submission.nmlsId) || "Not provided",
    role: singleLine(submission.role),
    monthlyVolume: singleLine(submission.monthlyVolume),
    channels: singleLine(submission.channels.join(", ")),
    currentEngine: singleLine(submission.pricingStack) || "Not provided",
    message: submission.message,
    receivedAtText: receivedAt ? formatReceivedAt(receivedAt) : "",
  };
}

function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

function renderHtml(template: string, fields: FieldValues, footerHtml: string): string {
  const withMailto = template.replaceAll("mailto:{{email}}", mailtoHref(fields.email));
  const messageHtml = escapeHtml(fields.message)
    .replace(/\r\n/g, "<br>")
    .replace(/\n/g, "<br>")
    .replace(/\r/g, "<br>");
  const values: Record<string, string> = {
    name: escapeHtml(fields.name),
    email: escapeHtml(fields.email),
    company: escapeHtml(fields.company),
    nmls_company_id: escapeHtml(fields.nmls),
    role: escapeHtml(fields.role),
    monthly_volume: escapeHtml(fields.monthlyVolume),
    channels: escapeHtml(fields.channels),
    current_engine: escapeHtml(fields.currentEngine),
    message: messageHtml,
    site_url: escapeHtml(SITE_URL),
    received_at: escapeHtml(fields.receivedAtText),
    source: escapeHtml(SOURCE_LABEL),
    SENTINEL_REQUIRED_FOOTER: footerHtml,
  };

  return withMailto.replace(/\{\{([A-Za-z0-9_]+)\}\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : value;
  });
}

function mailtoHref(email: string): string {
  if (/[\u0000-\u001F\u007F]/.test(email) || !isEmailAddress(email)) {
    return SITE_URL;
  }
  const encoded = encodeURIComponent(email).replace(
    /[!'()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `mailto:${encoded}`;
}

function formatReceivedAt(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  const dayPeriod = part("dayPeriod").replace(/\s/g, "").toUpperCase();
  return `${part("month")} ${part("day")}, ${part("year")}, ${part("hour")}:${part("minute")} ${dayPeriod} PT`;
}

function detailLines(fields: FieldValues): string[] {
  return [
    `Full name: ${fields.name}`,
    `Work email: ${fields.email}`,
    `Company / lender: ${fields.company}`,
    `NMLS company ID: ${fields.nmls}`,
    `Role: ${fields.role}`,
    `Monthly loan volume: ${fields.monthlyVolume}`,
    `Channels: ${fields.channels}`,
    `Current pricing engine / LOS: ${fields.currentEngine}`,
    `Message:\n${fields.message}`,
  ];
}

function confirmationText(fields: FieldValues): string {
  return [
    CONFIRMATION_SUBJECT,
    "",
    `Hi ${fields.name},`,
    "",
    "Thank you for taking the time to tell us about your team. It genuinely means a lot that you are considering Ratesboard. We built it for capital markets and lock desk teams who want to see every basis point, and we would love to show you how it works on your own pricing. Someone from our team will personally reach out shortly. A copy of what you sent is below for your records.",
    "",
    ...detailLines(fields),
    "",
    `Visit Ratesboard: ${SITE_URL}`,
    "",
    LENDER_FOOTER_TEXT,
  ].join("\n");
}

function internalText(fields: FieldValues): string {
  return [
    internalSubject(fields.company),
    "",
    "A lender just submitted the Ratesboard contact form. The full submission is below.",
    "",
    `Received ${fields.receivedAtText}`,
    `Source: ${SOURCE_LABEL}`,
    "",
    ...detailLines(fields),
    "",
    `Reply to lender: ${mailtoHref(fields.email)}`,
    "",
    INTERNAL_FOOTER_TEXT,
  ].join("\n");
}
