import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a Ratesboard demo or contact our team.",
};

export default function ContactPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Request a demo</h1>
          <p>
            Tell us about your pricing stack, channels, and lock desk setup. We&apos;ll follow up
            about a walkthrough focused on your workflows.
          </p>
        </div>
      </header>

      <section className="container">
        <div className="prose">
          <div className="contact-card">
            <ContactForm />
            <p className="contact-disclaimer">No obligations and no guaranteed outcomes.</p>
          </div>

          <p style={{ marginTop: "2rem", color: "var(--slate-600)" }}>
            Prefer to explore first?{" "}
            <Link href="/platform">Review the platform overview</Link> or return to the{" "}
            <Link href="/">homepage</Link>.
          </p>
        </div>
      </section>
    </>
  );
}