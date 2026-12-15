import Link from "next/link";
import { KNOWE_URL } from "@/lib/constants";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <Link href="/" aria-label="Ratesboard home">
          {/* eslint-disable-next-line @next/next/no-img-element -- kit SVG; must not rasterize or resize off-ratio */}
          <img
            src="/brand/ratesboard-wordmark-color.svg"
            alt="Ratesboard"
            height={28}
            style={{ width: "auto", height: 28, display: "block" }}
            decoding="async"
          />
        </Link>

        <nav className="site-footer__links" aria-label="Footer">
          <Link href="/platform">Product</Link>
          <Link href="/lock-desk">Lock desk</Link>
          <Link href="/lock-policy">Lock policy</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/investors">Investors</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/mortgage-pricing-engine">What is a PPE?</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>

        <p className="site-footer__copy">
          ©{" "}
          <a href={KNOWE_URL} target="_blank" rel="noopener noreferrer">
            Knowe LLC
          </a>{" "}
          {year}
        </p>
      </div>
    </footer>
  );
}