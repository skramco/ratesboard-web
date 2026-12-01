import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Ratesboard privacy policy placeholder.",
};

export default function PrivacyPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Privacy</h1>
          <p>Placeholder privacy notice for the Ratesboard marketing site.</p>
        </div>
      </header>

      <section className="container prose">
        <p>
          This page is a placeholder while a full privacy policy is written. It will be replaced.
        </p>
        <h2>Contact form</h2>
        <p>
          The contact form collects your full name, work email, company or lender name, role,
          monthly loan volume, channels (retail, wholesale, and correspondent), and what you would
          like to discuss. NMLS company ID and your current pricing engine or loan origination
          system are optional.
        </p>
        <p>
          We use what you submit only to respond to your request. The details are emailed through
          Resend to our team, and a confirmation copy is emailed to the address you entered.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy questions related to Ratesboard, reach out through the address on our{" "}
          <a href="/contact">contact page</a>.
        </p>
        <h2>Updates</h2>
        <p>A full privacy policy will replace this placeholder.</p>
      </section>
    </>
  );
}