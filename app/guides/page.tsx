import type { Metadata } from "next";
import Link from "next/link";
import { GUIDE_GROUPS, GUIDES, guideGroup } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mortgage pricing engine and capital markets guides",
  description:
    "Guides to mortgage product and pricing engines (PPEs) and capital markets: pricing, hedging, mandatory execution, pull-through and the components of price.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Guides</h1>
          <p>
            Plain guides for capital markets, secondary and lock desk leaders on product and pricing
            engines (PPEs), hedging and execution.
          </p>
        </div>
      </header>
      <section className="container prose">
        {GUIDE_GROUPS.map((group) => (
          <section key={group.id} className="guide-group" aria-labelledby={`group-${group.id}`}>
            <h2 id={`group-${group.id}`}>{group.title}</h2>
            <p>{group.intro}</p>
            <ul className="guide-list">
              {GUIDES.filter((g) => guideGroup(g) === group.id).map((g) => (
                <li key={g.path} className="feature-card">
                  <Link href={g.path}>
                    <h3>{g.title}</h3>
                    <p>{g.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>
    </>
  );
}
