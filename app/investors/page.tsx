import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { InvestorSignupForm } from "@/components/InvestorSignupForm";
import "./investors.css";

export const metadata: Metadata = pageMetadata({
  title: "For correspondent investors",
  description:
    "Join Ratesboard as a correspondent investor at no cost. Your rate sheet, seller guide and lock policy go into the engine, so sellers price and qualify your loans exactly as you publish them.",
  path: "/investors",
});

const bestEx = [
  { name: "Your company", rate: "6.250%", price: "101.125", diff: "0.000", you: true },
  { name: "Investor B", rate: "6.250%", price: "101.050", diff: "−0.075" },
  { name: "Investor C", rate: "6.250%", price: "100.980", diff: "−0.145" },
  { name: "Investor D", rate: "6.250%", price: "100.810", diff: "−0.315" },
];

const priceBuild = [
  { label: "Base price, 6.250%, 45 day", amt: "100.875", src: "Your rate sheet · 30YR CONF · row 6.250" },
  { label: "FICO 760 to 779, LTV 75.01 to 80", amt: "−0.250", src: "Your rate sheet · LLPA grid, page 2", neg: true },
  { label: "Loan amount $400K to $450K", amt: "+0.125", src: "Your rate sheet · loan amount adj, page 3", pos: true },
  { label: "Servicing released premium", amt: "+0.375", src: "Your SRP schedule · TX, escrowed", pos: true },
];

const flywheel = [
  { t: "You join, free", b: "Our team builds your products from your rate sheets, your full seller guide and your lock policy." },
  { t: "Sellers price you right", b: "Every price traces to a line of your sheet, so what they lock is what you buy." },
  { t: "More loans fit your box", b: "Sellers see your guidelines and what a loan needs to qualify with you before they pick an investor." },
  { t: "You buy more, cleaner", b: "Fewer pricing disputes, fewer suspended files, more loans delivered to you." },
];

const docs = [
  { k: "PDF", t: "Correspondent seller guide", s: "Every page read and indexed" },
  { k: "PDF", t: "Lock policy", s: "Periods, extensions, relocks, cutoffs" },
  { k: "XLS", t: "Product matrices and overlays", s: "FICO, LTV, DTI, loan amount, property" },
  { k: "PDF", t: "Bulletins and announcements", s: "Dated changes, with effective dates" },
];

const rawFiles = [
  { t: "Rate sheet", s: "RateSheet_1214_AM.xlsx · 14 tabs" },
  { t: "LLPA grids", s: "Pricing_Adjustments.pdf · p. 2 to 6" },
  { t: "Seller guide and overlays", s: "Correspondent_Guide_v41.pdf · 412 pages" },
  { t: "Bulletin", s: "Bulletin_2026-31.pdf · condo changes" },
];

const cleanRows = [
  ["Conv 30 yr fixed", "6.250", "100.875", "FICO 760+, LTV 80: −0.250", "Max LTV 97"],
  ["Conv 30 yr fixed", "6.375", "101.250", "2 to 4 units: −1.000", "Max LTV 85"],
  ["FHA 30 yr fixed", "5.875", "101.500", "FICO 640 to 659: −0.500", "Min FICO 600"],
  ["VA 30 yr IRRRL", "5.750", "101.125", "Loan amt < 150K: −0.375", "Seasoning 210 days"],
];

const lockFlow = [
  { k: "Seller", t: "Locks in Ratesboard", b: "On your price and your lock policy, with the full price build attached." },
  { k: "Ratesboard", t: "Sends it to you", b: "Straight into your correspondent platform. No email, no rekeying." },
  { k: "Your system", t: "Registers the lock", b: "Best efforts or mandatory, the way your desk already works." },
  { k: "Seller", t: "Gets your confirmation", b: "Back in Ratesboard right away, so both sides see the same lock." },
];

const sellerCards = [
  {
    icon: "M4 5h16M4 12h10M4 19h7M17 15l2 2 3-4",
    t: "Your price, exactly as you published it",
    b: "Every adjustment ties back to the page and line of your rate sheet it came from. Sellers can see why the price is the price.",
    you: "fewer pricing disputes and fewer locks repriced at purchase review.",
  },
  {
    icon: "M11 5a6 6 0 1 0 0 12a6 6 0 1 0 0-12M20 20l-4.5-4.5",
    t: "Your guidelines, answered with the page cited",
    b: "A seller asks a question in plain words, such as max LTV on a two unit cash out, and gets your answer with the page of your guide it came from.",
    you: "loans built to your overlays from the start, so fewer conditions and suspended files.",
  },
  {
    icon: "M3 12h4l3-7 4 14 3-7h4",
    t: "Near misses turned into eligible loans",
    b: "When a loan just misses your program, Ratesboard shows the change that would make it fit, such as a lower loan amount or a different LTV.",
    you: "loans that would have gone elsewhere get restructured to fit your box.",
  },
  {
    icon: "M12 7v5l3 2M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16",
    t: "Your rate changes, live when you publish",
    b: "Each rate sheet you send is read, checked against the last one and published. Intraday reprices reach sellers without anyone retyping a grid.",
    you: "sellers stop locking stale prices after you move the market.",
  },
  {
    icon: "M12 3v18M16 7h-6a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H7",
    t: "A pricing engine smaller sellers can afford",
    b: "Ratesboard is priced so community lenders and growing correspondents can run real best execution, not a spreadsheet of emailed sheets.",
    you: "more sellers able to price, compare and sell to you.",
  },
  {
    icon: "M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3M8 12l3 3 5-6",
    t: "Locks with your terms attached",
    b: "Lock periods, extensions and relock rules follow your lock policy, and each lock keeps the exact price build it was made with.",
    you: "a clean record of what was locked and why, if a price is ever questioned.",
  },
];

const investorGets: Array<[string, string]> = [
  ["Be found by new sellers.", "Lenders on Ratesboard who are not yet approved with you can see your programs and request approval from inside the app."],
  ["You decide who sees your rates.", "Only sellers you approve price your products. You control products, states and channels."],
  ["Catch sheet errors before a seller locks them.", "Each sheet is compared with the one before it. Unusual moves are flagged and an older file never quietly replaces a newer one."],
  ["Talk to your sellers where they price.", "Post product launches, guideline changes and pricing specials to your approved sellers."],
  ["See where you win and where you just miss, in your inbox.", "How often your products are priced, how often you are best execution, and by how many basis points you lost the rest, by FICO, LTV and loan amount. Emailed to you daily, weekly or monthly, on the schedule you choose. No login needed."],
  ["No IT lift.", "Keep sending rate sheets the way you do today. Our team builds your setup from your guides and sheets, and you review it before anyone prices it."],
];

const insights = [
  { l: "Scenarios priced", w: 100, v: "4,812" },
  { l: "You were best ex", w: 27, v: "27%" },
  { l: "Missed by 5 bp or less", w: 18, v: "18%", alt: true },
  { l: "Locked with you", w: 21, v: "21%" },
  { l: "Sellers pricing you", w: 62, v: "37" },
];

const steps = [
  { t: "Sign up", b: "Tell us who you are, what you buy and which sellers you work with today.", tag: "5 minutes" },
  { t: "Send your files", b: "Your guides, matrices, lock policy and a current rate sheet. The same files your sellers already get.", tag: "Files you already have" },
  { t: "We build, you review", b: "Our team sets up your products, eligibility and pricing. You check prices against your own sheet before anything goes live.", tag: "Done by our team" },
  { t: "Go live with your sellers", b: "Choose which sellers see you, invite the ones not on Ratesboard yet, and send rate sheets as you do today.", tag: "Daily sheets, auto published" },
];

const faqs = [
  { q: "Is it really free?", a: "Yes. There is no fee to join, no fee per seller, and no fee per lock or per loan. Lenders pay for Ratesboard. Investors do not." },
  { q: "Who can see our pricing?", a: "Only the sellers you approve. Other lenders on Ratesboard can see that you offer programs and ask you for approval, but they cannot price your products until you say yes. Other investors never see your pricing." },
  { q: "Do we have to build an integration?", a: "No. Keep sending rate sheets the way you do today. Our team reads your sheets and guides and sets up your products. If you already publish a file feed, we can read that instead. If you want locks to flow straight into your system, we will build that integration with your team." },
  { q: "How do we get our insights?", a: "By email, on the schedule you choose: daily, weekly or monthly. There is nothing to log in to." },
  { q: "What happens when we change pricing intraday?", a: "Send the new sheet as you normally would. It is read, compared with the last sheet and published to your sellers. Changes that look unusual are flagged for review first." },
  { q: "Does this replace how we distribute pricing today?", a: "No. Joining Ratesboard does not change any other way you distribute pricing. It adds the lenders who price on Ratesboard." },
  { q: "Can we invite sellers who are not on Ratesboard?", a: "Yes. Add them when you sign up or later. We will reach out to them, and they price you from day one if they join." },
];

function Icon({ d }: { d: string }) {
  return (
    <span className="inv-ico" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={d} />
      </svg>
    </span>
  );
}

export default function InvestorsPage() {
  return (
    <div className="inv">
      {/* Hero */}
      <section className="inv-hero">
        <div className="container inv-hero__grid">
          <div>
            <p className="inv-eyebrow">For correspondent investors</p>
            <h1>Put your pricing where your sellers price loans.</h1>
            <p className="inv-lead">
              Ratesboard is the pricing engine correspondent lenders use to price, lock and sell their loans. Join as an
              investor at no cost. Your rate sheet, seller guide and lock policy go into the engine, so your products
              are priced and qualified exactly as you publish them on every screen your sellers use to decide who gets
              the loan.
            </p>
            <div className="inv-ctas">
              <a className="btn btn--primary inv-btn-lg" href="#join">
                Join as an investor, free
              </a>
              <a className="btn btn--secondary inv-btn-lg" href="#how">
                See how it works
              </a>
            </div>
            <ul className="inv-zero">
              <li>
                <b>$0</b>to join
              </li>
              <li>
                <b>$0</b>per seller or per loan
              </li>
              <li>
                <b>0</b>IT projects
              </li>
            </ul>
          </div>

          <div className="inv-shot" aria-label="Illustration of a seller pricing a loan in Ratesboard">
            <div className="inv-shot__bar">
              <span className="inv-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              Best execution · what your seller sees
              <span className="inv-ill">Illustrative</span>
            </div>
            <div className="inv-scn">
              {["Conv 30 yr fixed", "$425,000", "FICO 762", "LTV 80%", "Purchase", "45 day lock"].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <table className="inv-bx">
              <thead>
                <tr>
                  <th>Investor</th>
                  <th className="n">Rate</th>
                  <th className="n">Price</th>
                  <th className="n inv-hide-s">vs best</th>
                </tr>
              </thead>
              <tbody>
                {bestEx.map((r) => (
                  <tr key={r.name} className={r.you ? "you" : undefined}>
                    <td>
                      {r.name}
                      {r.you ? (
                        <>
                          {" "}
                          <span className="inv-you">You</span>
                          <br />
                          <span className="inv-best">Best execution</span>
                        </>
                      ) : null}
                    </td>
                    <td className="n">{r.rate}</td>
                    <td className="n">{r.price}</td>
                    <td className={r.you ? "n inv-hide-s" : "n inv-hide-s inv-neg"}>{r.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="inv-ledger">
              <div className="inv-ledger__head">
                <b>Why 101.125</b>
                <span className="inv-ill">Every line from your sheet</span>
              </div>
              <ul>
                {priceBuild.map((p) => (
                  <li key={p.label}>
                    <span>{p.label}</span>
                    <span className={p.neg ? "amt inv-neg" : p.pos ? "amt inv-pos" : "amt"}>{p.amt}</span>
                    <span className="src">{p.src}</span>
                  </li>
                ))}
              </ul>
              <div className="inv-ledger__total">
                <span>Your price to this seller</span>
                <span className="amt">101.125</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why free */}
      <section className="inv-sec inv-sec--navy">
        <div className="container">
          <div className="inv-intro inv-intro--left">
            <p className="inv-eyebrow">Why it costs you nothing</p>
            <h2>Lenders pay for Ratesboard. Investors make it worth paying for.</h2>
            <p className="inv-body">
              Our customers are the lenders who sell to you. The more investors they can price on one screen, the
              better their execution, so we bring investors on at no cost. No platform fee, no per seller fee, no fee
              per lock or per loan. Every side of the trade gets better when you are on it:
            </p>
          </div>
          <ol className="inv-fly">
            {flywheel.map((f, i) => (
              <li key={f.t} className={i === 0 ? "hot" : undefined}>
                <b>{f.t}</b>
                <p>{f.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Guide depth */}
      <section className="inv-sec inv-sec--mist">
        <div className="container inv-split">
          <div>
            <p className="inv-eyebrow">Your guide, all of it</p>
            <h2>We read your whole seller guide and lock policy. Not just your rate sheet.</h2>
            <p className="inv-body">
              Send us as much of your documentation as you want in the engine: your seller guide, overlays, product
              matrices, lock policy, bulletins and announcements. We read every page and build it into how your
              products are priced and qualified.
            </p>
            <ul className="inv-checks">
              <li>
                <b>Your sellers know what can and cannot go to you</b> before they price, structure or lock the loan,
                with the page of your guide that says so.
              </li>
              <li>
                <b>Near misses come with the fix.</b> When a loan is close to fitting your program, sellers see exactly
                what it would take to deliver it to you.
              </li>
              <li>
                <b>Your lock policy is the lock policy.</b> Lock periods, extensions, relocks and cutoffs follow your
                rules, not a generic default.
              </li>
              <li>
                <b>Your guide changes, the engine changes.</b> Send an updated guide or bulletin and the new version is
                read, compared and put in effect on the date you set.
              </li>
            </ul>
          </div>
          <div className="inv-panel" aria-label="Illustration of an investor's documents turned into eligibility answers">
            <div className="inv-panel__cap">
              <span>Your documentation in Ratesboard</span>
              <span className="inv-ill">Illustrative</span>
            </div>
            <ul className="inv-docs">
              {docs.map((d) => (
                <li key={d.t}>
                  <span className="fi">{d.k}</span>
                  <span>
                    {d.t}
                    <small>{d.s}</small>
                  </span>
                  <span className="st">In effect</span>
                </li>
              ))}
              <li className="add">
                <span className="fi">+</span>
                <span>
                  Anything else you want us to use<small>FAQs, condition lists, servicing notes</small>
                </span>
                <span />
              </li>
            </ul>
            <p className="inv-arrow">What your sellers see on each loan</p>
            <div className="inv-verdicts">
              <div className="vd ok">
                <b>Can go to you</b>Conv 30 yr, 2 unit purchase, FICO 741, LTV 75%.
                <span className="src">Your seller guide · 2 to 4 units, p. 48</span>
              </div>
              <div className="vd nm">
                <b>Near miss: lower the loan amount by $12,500</b>Cash out refi at 76.4% LTV. Your max for this
                occupancy is 75%.<span className="src">Your overlay matrix · cash out, investment</span>
              </div>
              <div className="vd no">
                <b>Cannot go to you</b>Non-warrantable condo is not eligible for this program.
                <span className="src">Your seller guide · condo eligibility, p. 61</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organized data */}
      <section className="inv-sec">
        <div className="container">
          <div className="inv-intro">
            <p className="inv-eyebrow">Your pricing, organized</p>
            <h2>One clean, consistent version of your pricing and guidelines, ready to send anywhere.</h2>
            <p className="inv-body">
              Today your rate sheet, LLPAs and eligibility go out as PDFs and spreadsheets, each in its own layout, and
              every seller has to read them their own way. We turn all of it into one organized set of products,
              prices, adjustments and eligibility rules that systems can read directly, with every number tied back to
              the page it came from.
            </p>
          </div>
          <div className="inv-norm">
            <div className="inv-raw" aria-label="What you send today">
              {rawFiles.map((f) => (
                <div key={f.t}>
                  <b>{f.t}</b>
                  <code>{f.s}</code>
                </div>
              ))}
            </div>
            <div className="inv-to" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </div>
            <div className="inv-clean" aria-label="Illustration of organized pricing data">
              <div className="inv-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Rate</th>
                      <th>45 day</th>
                      <th className="inv-hide-s">Adjustment</th>
                      <th>Eligibility</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cleanRows.map((r, i) => (
                      <tr key={i}>
                        <td>{r[0]}</td>
                        <td>{r[1]}</td>
                        <td>{r[2]}</td>
                        <td className="inv-hide-s">{r[3]}</td>
                        <td>{r[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="inv-outs">
                <span>Sent to:</span>
                <span className="o live">Your sellers on Ratesboard</span>
                <span className="o">Other pricing engines</span>
                <span className="o">Your own systems</span>
              </div>
            </div>
          </div>
          <p className="inv-ill inv-ill--right">Illustrative figures</p>
          <div className="inv-norm-pts">
            <div>
              <h3>Pricing and LLPAs</h3>
              <p>Base prices, lock periods and every adjustment grid, read the same way every day, even when your sheet layout changes.</p>
            </div>
            <div>
              <h3>Eligibility</h3>
              <p>Your guide and overlays become rules a system can check: FICO, LTV, DTI, loan amount, property and occupancy, each one citing its page.</p>
            </div>
            <div>
              <h3>Sent where you need it</h3>
              <p>Your sellers on Ratesboard get it the moment you publish. When you are ready, the same data can feed other pricing engines or your own systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lock integration */}
      <section className="inv-sec inv-sec--navy">
        <div className="container">
          <div className="inv-intro inv-intro--left">
            <p className="inv-eyebrow">Locks that land in your system</p>
            <h2>Want locks to flow straight to you? We will build the integration with your team.</h2>
            <p className="inv-body">
              If you are open to it, we do the heavy lifting to connect Ratesboard to your correspondent platform. We
              work directly with your team to build it, so a seller&apos;s lock reaches your system the moment they make
              it, on your terms.
            </p>
          </div>
          <div className="inv-modes">
            {["Automatic best efforts locks", "Mandatory commitments", "Extensions and relocks", "Whatever you run today"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <ol className="inv-lflow">
            {lockFlow.map((s, i) => (
              <li key={i}>
                <span className="k">{s.k}</span>
                <b>{s.t}</b>
                <p>{s.b}</p>
              </li>
            ))}
          </ol>
          <p className="inv-note">
            Optional. Without an integration, you still go live on Ratesboard and receive locks the way you do today.
          </p>
        </div>
      </section>

      {/* Seller benefits */}
      <section className="inv-sec">
        <div className="container">
          <div className="inv-intro">
            <p className="inv-eyebrow">What your sellers get</p>
            <h2>Better tools for your sellers mean better loans for you.</h2>
            <p className="inv-body">
              Every seller who prices you in Ratesboard works from your own sheet and your own guide. That is good for
              them, and it shows up in your pull through.
            </p>
          </div>
          <div className="inv-cards">
            {sellerCards.map((c) => (
              <article key={c.t} className="inv-card">
                <Icon d={c.icon} />
                <h3>{c.t}</h3>
                <p>{c.b}</p>
                <p className="so">
                  <b>For you:</b> {c.you}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Investor benefits */}
      <section className="inv-sec inv-sec--mist">
        <div className="container inv-split">
          <div>
            <p className="inv-eyebrow">What you get</p>
            <h2>Reach, accuracy and insight, without an integration project.</h2>
            <ul className="inv-checks">
              {investorGets.map(([b, t]) => (
                <li key={b}>
                  <b>{b}</b> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="inv-panel" aria-label="Illustration of an investor insights email">
            <div className="inv-panel__cap">
              <span>Your weekly insights email · last 30 days</span>
              <span className="inv-ill">Illustrative</span>
            </div>
            {insights.map((r) => (
              <div key={r.l} className="inv-ins">
                <span>{r.l}</span>
                <span className="bar">
                  <i className={r.alt ? "alt" : undefined} style={{ width: `${r.w}%` }} />
                </span>
                <span className="val">{r.v}</span>
              </div>
            ))}
            <div className="inv-miss">
              <b>Biggest near miss: FICO 700 to 719, LTV 90.01 to 95</b>
              You trailed best execution by <span className="num">3.5 bp</span> on 212 priced scenarios. A smaller LLPA
              in that cell would have made you best ex on most of them.
            </div>
            <p className="inv-panel__note">
              Emailed on your schedule: daily, weekly or monthly. Totals cover your approved sellers only. Other
              investors are never named and their prices are never shown.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="inv-sec" id="how">
        <div className="container">
          <div className="inv-intro">
            <p className="inv-eyebrow">How it works</p>
            <h2>From sign up to your first priced loan.</h2>
          </div>
          <ol className="inv-how">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span className="dot">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
                <span className="t">{s.tag}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="inv-sec inv-sec--mist">
        <div className="container">
          <div className="inv-intro">
            <p className="inv-eyebrow">Questions investors ask</p>
            <h2>The fine print, in plain words.</h2>
          </div>
          <div className="inv-faq">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Join */}
      <section className="inv-sec" id="join">
        <div className="container inv-join">
          <div>
            <p className="inv-eyebrow">Join as an investor</p>
            <h2>Tell us about your correspondent program.</h2>
            <p className="inv-body">
              Free to join, and it takes about five minutes. A member of our team will reply within one business day
              to set up your files.
            </p>
            <ul className="inv-promise">
              <li>
                <span className="ck" aria-hidden="true" />
                <span>
                  <b>Free, with nothing to sign today</b>Signing up starts a conversation, not a contract.
                </span>
              </li>
              <li>
                <span className="ck" aria-hidden="true" />
                <span>
                  <b>You review before you go live</b>Nobody prices your products until you have checked them.
                </span>
              </li>
              <li>
                <span className="ck" aria-hidden="true" />
                <span>
                  <b>You choose your sellers</b>Your rates are shown only to sellers you approve.
                </span>
              </li>
            </ul>
            <p className="inv-body inv-small">
              Are you a lender looking for a pricing engine? <Link href="/contact">Request a demo</Link>.
            </p>
          </div>
          <div className="inv-formcard">
            <InvestorSignupForm />
          </div>
        </div>
      </section>

      <section className="inv-sec inv-sec--navy inv-final">
        <div className="container">
          <h2>Be on the screen where your sellers choose an investor.</h2>
          <p className="inv-body">Join at no cost, review your setup before it goes live, and choose the sellers who see you.</p>
          <a className="btn btn--primary inv-btn-lg" href="#join">
            Join as an investor, free
          </a>
        </div>
      </section>
    </div>
  );
}
