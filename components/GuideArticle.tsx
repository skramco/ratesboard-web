import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GUIDES, guideGroup, type Guide } from "@/lib/guides";
import { guidePhoto } from "@/lib/guide-art";
import { SITE_URL } from "@/lib/seo";

export type GuideFaq = { q: string; a: string };

type GuideArticleProps = {
  guide: Guide;
  /** One or two sentences under the title. */
  lead: string;
  faqs?: GuideFaq[];
  children: ReactNode;
};

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Layout for a guide: breadcrumb, title, body, questions, related guides, and structured data. */
export function GuideArticle({ guide, lead, faqs = [], children }: GuideArticleProps) {
  const url = `${SITE_URL}${guide.path}`;
  const photo = guidePhoto(guide.path);
  const group = guideGroup(guide);
  const others = GUIDES.filter((g) => g.path !== guide.path && guideGroup(g) === guideGroup(guide));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        url,
        mainEntityOfPage: url,
        datePublished: guide.updated,
        dateModified: guide.updated,
        image: `${SITE_URL}${photo.src}`,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        about: { "@id": `${SITE_URL}/#software` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: `${SITE_URL}/guides`,
          },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Static content from this page, no user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className={`guide-hero guide-hero--${group}`}>
        <div className="container guide-hero__inner">
          <div className="guide-hero__text">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/guides">Guides</Link>
            </nav>
            <p className="guide-hero__eyebrow">
              {group === "capital-markets" ? "Capital markets guide" : "Pricing engine guide"}
            </p>
            <h1>{guide.title}</h1>
            <p className="guide-hero__lead">{lead}</p>
            <p className="guide-meta">Updated {formatDate(guide.updated)}</p>
          </div>
          <figure className="guide-hero__photo">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1600}
              height={1000}
              sizes="(min-width: 960px) 460px, 100vw"
              priority
            />
          </figure>
        </div>
      </header>

      <article className="container prose guide">
        {children}

        {faqs.length > 0 && (
          <section aria-labelledby="guide-faq">
            <h2 id="guide-faq">Questions</h2>
            <div className="guide-faq">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <aside className="guide-related" aria-labelledby="guide-related">
          <h2 id="guide-related">More guides</h2>
          <ul className="guide-related__list">
            {others.map((g) => {
              const p = guidePhoto(g.path);
              return (
                <li key={g.path}>
                  <Link href={g.path}>
                    <Image src={p.src} alt="" width={160} height={100} sizes="80px" />
                    <span>{g.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
      </article>

      <section className="section section--navy">
        <div className="container cta-band">
          <h2>See the pricing engine that shows its work</h2>
          <p>Bring a few of your own loan scenarios and we will price them with you.</p>
          <div className="cta-band__actions">
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
