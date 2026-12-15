import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms of use for the Ratesboard marketing website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Terms of Use</h1>
          <p>Effective date: December 1, 2026</p>
        </div>
      </header>

      <section className="container prose">
        <h2>About these terms</h2>
        <p>
          These Terms of Use (&quot;Terms&quot;) apply to your use of the Ratesboard marketing
          website at ratesboard.com (the &quot;Site&quot;). Ratesboard is a product of Knowe LLC, a
          Delaware limited liability company (&quot;Knowe,&quot; &quot;we,&quot; &quot;us&quot;).
          Our address is Knowe LLC, 611 South DuPont Highway, Suite 102, Dover, DE 19901. You can
          reach us at <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a>.
        </p>

        <h2>Accepting these terms</h2>
        <p>
          By using the Site, you agree to these Terms and to our <Link href="/privacy">Privacy Policy</Link>.
          If you do not agree, please do not use the Site.
        </p>

        <h2>Who may use the Site</h2>
        <p>
          The Site is for businesses, mainly mortgage lenders and their teams, who want to learn
          about Ratesboard. You must be at least 18 and, if you use the Site for a company, you
          must have authority to act for that company. The Site is not for consumers shopping for a
          loan.
        </p>

        <h2>The Site is informational</h2>
        <p>
          The Site describes Ratesboard, a software product for mortgage pricing, lock desk and
          capital markets workflows. Everything on the Site is general information.
        </p>
        <ul>
          <li>
            Rates, prices, sheet dates, margins, lock flows, identifiers and other examples on the
            Site are illustrative samples. They are not live market data.
          </li>
          <li>
            Nothing on the Site is an offer, quote, rate lock, loan approval, commitment to lend,
            or advertisement of credit terms.
          </li>
          <li>
            Descriptions of features describe what we are building or offering and may change. They
            are not a promise that any feature will be available at any time.
          </li>
        </ul>

        <h2>We are not a lender or a broker, and we do not give advice</h2>
        <p>
          Ratesboard is technology. Knowe does not make loans, broker loans, or offer credit, and
          the Site is not a way to apply for a mortgage. Nothing on the Site is legal, financial,
          tax, accounting, compliance or lending advice. If you are a lender, you are responsible
          for your own pricing decisions, disclosures and compliance with the laws that apply to
          you. Please talk to your own advisers.
        </p>

        <h2>No guarantee and no customer relationship from the contact form</h2>
        <p>
          Sending us a message or submitting the &quot;Request a demo&quot; form does not create a
          customer relationship, a contract, or any duty for either of us. We may decline to
          respond, and we do not promise a response time, a demonstration, a price or any outcome.
        </p>

        <h2>Paid services need a separate agreement</h2>
        <p>
          If you become a Ratesboard customer, the service will be provided under a separate
          written agreement signed by you and Knowe. That agreement controls the service. If it
          conflicts with these Terms, the written agreement controls.
        </p>

        <h2>Acceptable use</h2>
        <p>When you use the Site, you agree not to:</p>
        <ul>
          <li>break the law or use the Site to harm anyone</li>
          <li>
            attempt to get unauthorized access to the Site, our hosting, or our systems, or probe
            or test their security without our written permission
          </li>
          <li>
            interfere with the Site, overload it, or send automated or repeated submissions through
            the contact form
          </li>
          <li>
            submit anything false or misleading, or submit information about another person without
            the right to do so
          </li>
          <li>
            submit Social Security numbers, loan numbers, or other nonpublic personal information
            about borrowers or applicants
          </li>
          <li>
            copy, scrape or reuse the Site&apos;s content in bulk, or use it to build a competing
            product
          </li>
          <li>introduce malware or other harmful code</li>
        </ul>
        <p>We may block access, remove submissions, or stop responding to anyone who breaks these rules.</p>

        <h2>Intellectual property</h2>
        <p>
          The Site, including the Ratesboard name, logo, design, text, graphics and software,
          belongs to Knowe LLC or its licensors and is protected by intellectual property laws. You
          may view the Site and share links to it. You may not copy, modify, distribute or create
          derivative works from it except as the law allows or as we agree in writing. All rights
          not expressly granted are reserved. If you send us feedback or suggestions, you allow us
          to use them without payment or obligation, and we will not name you as the source without
          asking.
        </p>

        <h2>Links to other sites</h2>
        <p>
          The Site may link to other websites, such as the website of Knowe LLC. We do not control
          them and are not responsible for their content or practices. A link is not an
          endorsement.
        </p>

        <h2>Disclaimer of warranties</h2>
        <p>
          The Site and its content are provided &quot;as is&quot; and &quot;as available.&quot; To
          the fullest extent the law allows, we make no warranties of any kind, express or implied,
          including warranties of accuracy, completeness, availability, merchantability, fitness
          for a particular purpose, and non-infringement. We do not promise that the Site will be
          uninterrupted, secure or free of errors.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent the law allows, Knowe and its members, managers, employees and
          agents are not liable for any indirect, incidental, special, consequential, exemplary or
          punitive damages, or for lost profits, revenue, data or business, arising from your use
          of the Site or reliance on its content, even if we were told the damages were possible.
          Our total liability for any claim relating to the Site is limited to the greater of $100
          or the amount you paid us to use the Site. Some places do not allow certain limits, so
          some of this may not apply to you. Nothing in these Terms limits liability that cannot be
          limited by law. This section does not limit what a separate written agreement says about
          a paid service.
        </p>

        <h2>Indemnity</h2>
        <p>
          If your misuse of the Site, your violation of these Terms, or something you submit
          through the Site causes a third party to bring a claim against Knowe, you agree to
          reimburse us for the reasonable losses and costs of that claim. We will tell you about
          the claim promptly, and we will let you take part in the defense where that is practical.
        </p>

        <h2>Governing law and where disputes go</h2>
        <p>
          These Terms are governed by the laws of the State of Delaware, without regard to its
          conflict of laws rules. Any dispute about these Terms or the Site will be brought in the
          state or federal courts located in Delaware, and you and we consent to those courts&apos;
          jurisdiction. Before filing a claim, please email us at{" "}
          <a href="mailto:hello@ratesboard.com">hello@ratesboard.com</a> so we can try to resolve it
          informally.
        </p>

        <h2>Changes to the Site and these terms</h2>
        <p>
          We may change or remove parts of the Site at any time. We may update these Terms by
          posting a new version here with a new effective date. If you keep using the Site after
          the change, you accept the updated Terms.
        </p>

        <h2>General</h2>
        <p>
          If part of these Terms cannot be enforced, the rest stays in effect. If we do not enforce
          a right right away, we have not given it up. You may not transfer your rights under these
          Terms without our consent. These Terms, together with the Privacy Policy, are the whole
          agreement between you and us about the Site.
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
