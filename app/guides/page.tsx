import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mortgage pricing engine guides",
  description:
    "Guides to mortgage product and pricing engines (PPEs): what they do, what they cost, and how to choose one.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Mortgage pricing engine guides</h1>
          <p>
            Plain guides for capital markets, secondary and lock desk leaders on product and pricing
            engines (PPEs): what they do, what they cost and how to choose one.
          </p>
        </div>
      </header>
      <section className="container prose">
        <ul className="guide-list">
          {GUIDES.map((g) => (
            <li key={g.path} className="feature-card">
              <Link href={g.path}>
                <h2>{g.title}</h2>
                <p>{g.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
