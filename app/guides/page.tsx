import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { guidePhoto } from "@/lib/guide-art";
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
      <header className="guide-hero guide-hero--pricing">
        <div className="container guide-hero__inner">
          <div className="guide-hero__text">
            <p className="guide-hero__eyebrow">Guides</p>
            <h1>Pricing engine and capital markets guides</h1>
            <p className="guide-hero__lead">
              Plain guides for capital markets, secondary and lock desk leaders on product and
              pricing engines (PPEs), hedging and execution.
            </p>
          </div>
          <figure className="guide-hero__photo">
            <Image
              src={guidePhoto("guides-index").src}
              alt={guidePhoto("guides-index").alt}
              width={1600}
              height={1000}
              sizes="(min-width: 960px) 460px, 100vw"
              priority
            />
          </figure>
        </div>
      </header>
      <section className="container prose">
        {GUIDE_GROUPS.map((group) => (
          <section key={group.id} className="guide-group" aria-labelledby={`group-${group.id}`}>
            <h2 id={`group-${group.id}`}>{group.title}</h2>
            <p>{group.intro}</p>
            <ul className="guide-list guide-list--cards">
              {GUIDES.filter((g) => guideGroup(g) === group.id).map((g) => (
                <li key={g.path} className={`guide-card guide-card--${group.id}`}>
                  <Link href={g.path}>
                    <Image
                      src={guidePhoto(g.path).src}
                      alt=""
                      width={1600}
                      height={1000}
                      sizes="(min-width: 960px) 340px, (min-width: 640px) 45vw, 100vw"
                    />
                    <div className="guide-card__body">
                      <h3>{g.title}</h3>
                      <p>{g.description}</p>
                    </div>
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
