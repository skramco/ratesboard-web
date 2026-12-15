import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Knowe LLC collects, uses, and shares information on the Ratesboard marketing website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Effective date: December 1, 2026</p>
        </div>
      </header>

      <section className="container prose">
        <h2>Who we are</h2>
        <p>
          Ratesboard is a product of Knowe LLC, a Delaware limited liability company
          (&quot;Knowe,&quot; &quot;we,&quot; &quot;us&quot;). Our address is Knowe LLC, 611 South
          DuPont Highway, Suite 102, Dover, DE 19901. You can reach us at{" "}
          <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a>.
        </p>
        <p>
          Ratesboard is software for mortgage lenders, covering pricing, lock desk and capital
          markets workflows. This policy covers the Ratesboard marketing website at ratesboard.com
          (the &quot;Site&quot;). The Site is for businesses. It is not meant for consumers, and we
          do not collect consumer loan information through it.
        </p>

        <h2>Information we collect</h2>
        <p>
          <strong>Information you give us.</strong> If you use the &quot;Request a demo&quot; form
          on the Site, we collect:
        </p>
        <ul>
          <li>your full name</li>
          <li>your work email address</li>
          <li>your company or lender name</li>
          <li>your NMLS company ID (optional)</li>
          <li>your role (for example capital markets or lock desk)</li>
          <li>your approximate monthly loan volume (a range you pick)</li>
          <li>the channels you operate in (retail, wholesale, correspondent)</li>
          <li>your current pricing engine or loan origination system (optional)</li>
          <li>the message you write to us</li>
        </ul>
        <p>
          If you email us at <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a>, we
          collect your email address, your name if you include it, and whatever you write.
        </p>
        <p>
          <strong>Information collected automatically.</strong> Our hosting provider, Netlify,
          receives technical information when you visit the Site, such as your IP address, browser
          type, device type, the pages requested, and the date and time. This is normal for any
          website and is used to deliver the Site and keep it secure. When you submit the form, we
          also briefly count submissions by IP address in temporary server memory so we can limit
          repeated or automated submissions. We do not store that count in a database.
        </p>
        <p>
          <strong>What we do not collect.</strong> The Site does not use analytics tools,
          advertising or tracking pixels, or chat widgets. It does not set cookies and does not use
          browser local storage. The Site does not load third-party scripts, and it serves its own
          fonts. If that changes, we will update this policy before the change goes live. The Site
          has no user accounts or sign-in.
        </p>
        <p>
          <strong>Please do not send us borrower information.</strong> Do not enter Social Security
          numbers, loan numbers, borrower names, account numbers, or other nonpublic personal
          information about borrowers or applicants in the form or by email. We do not need it to
          answer your request. Email is not a secure way to send sensitive information. If you send
          it to us by mistake, tell us at{" "}
          <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a> and we will delete it.
        </p>

        <h2>How we use information</h2>
        <p>We use the information you submit to:</p>
        <ul>
          <li>read and respond to your request, including scheduling a demonstration</li>
          <li>send you a one-time confirmation that we received your request</li>
          <li>
            understand which kinds of lenders are contacting us, so we can prepare for the
            conversation
          </li>
          <li>keep the Site secure and prevent spam and abuse</li>
          <li>meet legal obligations and protect our rights</li>
        </ul>
        <p>
          We do not use form submissions for advertising. We do not add you to a marketing list
          because you filled in the form. If we ever want to send marketing email, we will do it in
          line with applicable law and give you a way to opt out.
        </p>

        <h2>Emails we send when you submit the form</h2>
        <p>
          When you submit the form, two emails are sent through our email provider, Resend. One
          goes to our team at <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a> with
          what you entered. The other goes to the address you entered and repeats what you
          submitted. These are service messages about your request, not marketing. If you did not
          submit the form, reply to the confirmation and we will delete the information.
        </p>

        <h2>Who we share information with</h2>
        <p>
          We do not sell your personal information. We do not share it for cross-context behavioral
          advertising. We share it only with:
        </p>
        <ul>
          <li>
            <strong>Service providers that help us run the Site and respond to you.</strong> At
            this time these are Resend (sends the form emails), Netlify (hosts the Site), and our
            email and office productivity provider (receives and stores the emails sent to
            hello@ratesboard.com). They may process information in the United States. They may use
            it only to provide services to us.
          </li>
          <li>
            <strong>Professional advisers, and authorities when the law requires it</strong>, for
            example to comply with a legal request or to protect our rights, safety or property.
          </li>
          <li>
            <strong>A successor business</strong>, if Knowe LLC is involved in a merger, sale or
            similar transaction. We would tell you if your information became subject to a
            different privacy policy.
          </li>
        </ul>

        <h2>How long we keep information</h2>
        <p>
          We keep inquiries from the form and related emails for about 24 months after our last
          contact with you, then delete or anonymize them. We may keep them longer if we need them
          for a legal reason or while a business relationship is active. If you ask us to delete
          your information sooner, we will, unless we have to keep it by law. Hosting logs are kept
          by Netlify under its own schedule.
        </p>

        <h2>Security</h2>
        <p>
          We use reasonable measures to protect the information you give us. The Site is served
          over HTTPS. No website or email system is completely secure, and we cannot guarantee the
          security of information you send to us. Knowe is a new company and we are building out
          our security practices over time. We do not claim any security certification or audit.
        </p>

        <h2>Your choices and rights</h2>
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>know what personal information we hold about you and get a copy</li>
          <li>correct information that is wrong</li>
          <li>delete your information</li>
          <li>
            opt out of the sale or sharing of your personal information (we do not sell or share
            it, as described above)
          </li>
          <li>not be treated unfairly for using these rights</li>
        </ul>
        <p>
          This includes California residents under the California Consumer Privacy Act as amended
          (CCPA/CPRA), which can apply to business contacts as well as consumers. Anyone who
          contacts us may make these requests.
        </p>
        <p>
          <strong>How to exercise your rights.</strong> Email{" "}
          <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a> and tell us what you want.
          We may ask you to confirm you control the email address you used, so we do not give your
          information to someone else. We aim to respond within 45 days. You may use an authorized
          agent, and we may ask for proof of their authority. If you disagree with our response,
          reply and tell us why.
        </p>
        <p>
          <strong>Do Not Track.</strong> The Site does not track you across other websites, so
          there is nothing to turn off.
        </p>
        <p>You can ask us to stop emailing you at any time by replying to any email from us.</p>

        <h2>Children</h2>
        <p>
          The Site is for businesses and is not directed to anyone under 18. We do not knowingly
          collect information from children. If you think a child sent us information, tell us at{" "}
          <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a> and we will delete it.
        </p>

        <h2>Links to other sites</h2>
        <p>
          The Site links to other websites, for example the website of Knowe LLC. We do not control
          those sites and this policy does not cover them.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy. We will post the new version here and change the effective
          date. If we make a material change to how we use information you already gave us, we will
          tell you in a way that is reasonable under the circumstances.
        </p>

        <h2>Contact us</h2>
        <p>
          Knowe LLC (Ratesboard)
          <br />
          611 South DuPont Highway, Suite 102
          <br />
          Dover, DE 19901
          <br />
          <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a>
        </p>
      </section>
    </>
  );
}
