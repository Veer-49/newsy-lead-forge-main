import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/LeadForm";
import press from "@/assets/press.jpg";
import readers from "@/assets/readers.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SmartAds | Newspaper Advertising Agency — Book Print Ads" },
      {
        name: "description",
        content:
          "SmartAds plans and books newspaper advertising in 10,000+ dailies: display, classified, jackets and inserts. Get the free 2026 rate card.",
      },
      { property: "og:title", content: "SmartAds | Newspaper Advertising Agency — Book Print Ads" },
      {
        property: "og:description",
        content:
          "SmartAds plans and books newspaper advertising in 10,000+ dailies: display, classified, jackets and inserts. Get the free 2026 rate card.",
      },
    ],
  }),
  component: Index,
});

const publishers = [
  { name: "The Times of India", lang: "English", reach: "5.6M", cities: "15–20 editions" },
  { name: "Dainik Jagran", lang: "Hindi", reach: "16.9M", cities: "35–40 editions" },
  { name: "Hindustan Times", lang: "English", reach: "3–5M*", cities: "15–20 editions" },
  { name: "Dainik Bhaskar", lang: "Hindi", reach: "15.6M", cities: "60–65 editions" },
  { name: "The Hindu", lang: "English", reach: "2–3M*", cities: "15–20 editions" },
  { name: "Malayala Manorama", lang: "Malayalam", reach: "8.6M", cities: "15–20 editions" },
  { name: "Eenadu", lang: "Telugu", reach: "5–7M*", cities: "20–25 editions" },
  { name: "Lokmat", lang: "Marathi", reach: "6.3M", cities: "15–20 editions" },
  { name: "Economic Times", lang: "English / Business", reach: "1–2M*", cities: "10–15 editions" },
  { name: "Anandabazar Patrika", lang: "Bengali", reach: "3–5M*", cities: "5–10 editions" },
  { name: "Daily Thanthi", lang: "Tamil", reach: "7.4M", cities: "15–20 editions" },
  { name: "Gujarat Samachar", lang: "Gujarati", reach: "3–5M*", cities: "10–15 editions" },
];

const adTypes = [
  {
    name: "Front Page Display",
    price: "₹1,50,000",
    body: "Solus strips, ears and masthead units — the single highest-recall position in print.",
  },
  {
    name: "Full & Half Page",
    price: "₹1,00,000 onwards",
    body: "Colour display for launches, offers and public notices. Booked by section and edition.",
  },
  {
    name: "Classified Text & Display",
    price: "₹300 onwards",
    body: "Matrimonial, recruitment, tender, property, obituary and name-change notices.",
  },
  {
    name: "Jackets & Wraps",
    price: "₹3,50,000 onwards",
    body: "Your brand becomes the newspaper's cover — impossible to skip, impossible to block.",
  },
  {
    name: "Inserts & Sampling",
    price: "₹1.00 / copy",
    body: "Leaflets, catalogues and sachets hand-delivered inside the paper to chosen pincodes.",
  },
  {
    name: "Advertorials & Supplements",
    price: "₹1,00,000 onwards",
    body: "Editorial-style storytelling with the publication's own credibility attached.",
  },
];

const media = [
  {
    channel: "Digital Display",
    weakness:
      "Ad blockers, banner blindness and viewability challenges can limit advertising exposure.",
    print:
      "Newspapers offer a tangible, uninterrupted reading experience, with your advertisement placed directly alongside trusted editorial content.",
  },
  {
    channel: "Television",
    weakness: "High production costs, competitive ad slots and fragmented viewer attention.",
    print:
      "Newspapers provide space for detailed messaging, product information, pricing and promotional offers in a single advertisement.",
  },
  {
    channel: "Outdoor Advertising",
    weakness: "Limited space for detailed communication and location-dependent visibility.",
    print:
      "Newspapers allow brands to communicate complete offers, product details, QR codes, contact information and campaign messages.",
  },
  {
    channel: "Radio",
    weakness: "Audio-only communication with limited visual product presentation.",
    print:
      "Newspapers combine visuals and written information, allowing readers to revisit advertisements and retain important details.",
  },
  {
    channel: "Influencer Marketing",
    weakness:
      "Performance can vary depending on creator credibility, audience relevance and engagement quality.",
    print:
      "Newspaper advertising benefits from the established credibility of recognised publications and their editorial environments.",
  },
];

const proofStats = [
  { value: "86%", label: "Trust in newspaper ads", source: "Nielsen–ASCI–ISA study, 2020" },
  { value: "45%", label: "Read newspapers most days", source: "WARC India research, 2023" },
  {
    value: "56 min",
    label: "Average daily print consumption",
    source: "WARC India research, 2023",
  },
  { value: "21%", label: "Discover brands through print ads", source: "WARC India research, 2023" },
];

const cases = [
  {
    kicker: "Published case study",
    meta: "Retail · Regional newspaper advertising · 2022",
    head: "Amul – Turning Newspaper Space into a Retail Opportunity",
    body: "Amul created an innovative full-page newspaper advertisement by combining eight individual dairy product advertisements into one layout, customised for different regional markets.",
    results: [
      "Double-digit sales growth for less-visible product brands and 4,344 million campaign impressions.",
    ],
    stats: [
      ["4,344M", "impressions"],
      ["Double-digit", "sales growth"],
    ],
    source: "WARC / Emvies, 11 August 2022",
    url: "https://www.warc.com/en/article/amul:-vertical-upshot-to-drive-scale-and-roi-through-an-off-beat-print-solution-67b784c4886e45b5a9dbb820e0cb5143",
  },
  {
    kicker: "Published case study",
    meta: "Retail · Consumer electronics · 2020",
    head: "Croma – The Power of Print",
    body: "Croma partnered with Times Group's Power of Print initiative to encourage responsible e-waste disposal through newspaper advertising.",
    results: [
      "2× growth in doorstep e-waste pickup calls.",
      "16% increase in purchases with exchange against the first-half monthly average.",
      "18% increase in sales of green-tag products.",
    ],
    stats: [
      ["2×", "pickup calls"],
      ["+16%", "exchange purchases"],
      ["+18%", "green-tag sales"],
    ],
    source: "ETBrandEquity, 4 March 2020",
    url: "https://brandequity.economictimes.indiatimes.com/news/research/advertising/ads-that-work/74454708",
  },
  {
    kicker: "Published case study",
    meta: "Quick Commerce · Food & Beverage · 2026",
    head: "Instamart × Go Zero – The Newspaper That Looked Like a Refrigerator",
    body: "Instamart and Go Zero created an innovative LED-lit newspaper advertisement in Hindustan Times, designed to resemble a glowing refrigerator.",
    results: [
      "22.2 million+ social media reach.",
      "388K+ social engagements.",
      "Go Zero recorded its highest-ever single-day GMV on Instamart.",
    ],
    stats: [
      ["22.2M+", "social reach"],
      ["388K+", "engagements"],
      ["Record", "single-day GMV"],
    ],
    source: "Social Samosa, 16 June 2026",
    url: null,
  },
];

const reasons = [
  {
    n: "01",
    t: "Rates below the card, in writing",
    d: "Direct INS-accredited contracts with 10,000+ publications. We publish the discount you get, not a bundled 'agency fee'.",
  },
  {
    n: "02",
    t: "Planners, not order-takers",
    d: "Every plan starts from IRS/ABC circulation data, your pincode sales and the day-part your buyer actually reads.",
  },
  {
    n: "03",
    t: "Release in 4 hours",
    d: "In-house design and a 7-day release desk. Same-day classifieds, next-morning display in most editions.",
  },
  {
    n: "04",
    t: "Tearsheets and proof of publication",
    d: "Scanned tearsheet, edition list and circulation certificate for every release — audit-ready.",
  },
  {
    n: "05",
    t: "Measured like digital",
    d: "Unique QR, vanity numbers and coupon codes per edition, so you know which paper paid for itself.",
  },
  {
    n: "06",
    t: "10 years, 1,200+ advertisers",
    d: "From ₹300 classifieds to ₹4Cr multi-state campaigns, handled by the same desk.",
  },
];

function Index() {
  return (
    <div className="min-h-screen">
      {/* Masthead */}
      <header className="border-b border-rule bg-newsprint">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-center justify-between gap-2 py-2 font-head text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
            <span>Vol. X · No. 312</span>
            <span>Est. 2016 · INS Accredited Agency</span>
            <a href="tel:+919000000000" className="text-stamp">
              Media desk: +91 90000 00000
            </a>
          </div>
          <div className="masthead-rule py-5 text-center">
            <h1 className="text-5xl leading-none font-black tracking-tight sm:text-7xl">
              The SmartAds Times
            </h1>
            <p className="mt-3 font-head text-[0.7rem] uppercase tracking-[0.35em] text-muted-foreground">
              Newspaper Advertising Agency · Display · Classified · Jackets · Inserts
            </p>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 border-b border-rule py-2 font-head text-[0.7rem] uppercase tracking-[0.2em]">
            {[
              ["Publishers", "publishers"],
              ["Ad Types", "ad-types"],
              ["Print vs Media", "compare"],
              ["Case Studies", "cases"],
              ["Why SmartAds", "why"],
              ["Book Now", "book"],
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`} className="hover:text-stamp">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero — front page */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <div className="lg:border-r lg:border-rule lg:pr-8">
            <p className="font-head text-[0.7rem] uppercase tracking-[0.3em] text-stamp">
              Front page · Advertiser edition
            </p>
            <h2 className="mt-3 text-4xl leading-[0.95] font-black tracking-tight sm:text-6xl">
              Your Brand, On The Breakfast Table Of 4.2 Crore Readers Tomorrow Morning
            </h2>
            <p className="mt-4 border-y border-rule py-3 font-head text-sm uppercase tracking-[0.15em]">
              10,000+ publications · 14 languages · rates below the card · release in 4 hours
            </p>
            <div className="mt-5 gap-6 font-body text-[0.95rem] leading-relaxed md:columns-2">
              <p className="dropcap">
                SmartAds is a full-service newspaper advertising agency that plans, negotiates,
                designs and releases print campaigns across every major daily in the country. We
                have booked more than 62,000 releases since 2016 — from a single ₹300 classified to
                multi-state jacket takeovers.
              </p>
              <p className="mt-4">
                While digital inventory is auctioned to whoever bids highest, a newspaper page is
                finite, physical and trusted. That scarcity is exactly why print still delivers the
                cheapest qualified footfall for retail, education, real estate, BFSI and government
                notices.
              </p>
              <p className="mt-4 font-bold">
                Tell us your city, budget and offer. We will send back a costed plan with
                circulation figures — usually within the hour.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="border-2 border-ink bg-ink px-7 py-4 font-head text-sm uppercase tracking-[0.2em] text-primary-foreground shadow-[6px_6px_0_0_var(--color-stamp)] transition-transform hover:-translate-y-0.5"
              >
                Get my free media plan
              </a>
              <a
                href="#compare"
                className="border-b-2 border-stamp font-head text-sm uppercase tracking-[0.2em] text-stamp"
              >
                Why print beats digital →
              </a>
            </div>
            <figure className="mt-8 border-t border-rule pt-4">
              <img
                src={press}
                width={1280}
                height={896}
                alt="Newspaper printing press rolling out the morning edition"
                className="halftone w-full"
              />
              <figcaption className="mt-2 font-head text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
                Presses roll at 1:40 a.m. — copy deadline is 6 p.m. the previous evening.
              </figcaption>
            </figure>
          </div>

          <aside id="book" className="scroll-mt-24">
            <LeadForm compact />
            <dl className="mt-6 grid grid-cols-2 gap-px border border-ink bg-ink">
              {[
                ["10,000+", "Publications"],
                ["14", "Languages"],
                ["62,000", "Releases booked"],
                ["10 yrs", "On the desk"],
              ].map(([k, v]) => (
                <div key={v} className="bg-card p-4 text-center">
                  <dt className="font-display text-2xl font-bold">{k}</dt>
                  <dd className="font-head text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Publishers */}
      <Section id="publishers" kicker="Page 2 · Media list" title="Publishers we book directly">
        <div className="overflow-x-auto border border-ink bg-card">
          <table className="w-full border-collapse text-left font-body text-sm">
            <thead>
              <tr className="bg-ink font-head text-[0.65rem] uppercase tracking-[0.2em] text-primary-foreground">
                <th className="p-3">Publication</th>
                <th className="p-3">Language</th>
                <th className="p-3">Readership</th>
                <th className="p-3">Footprint</th>
              </tr>
            </thead>
            <tbody>
              {publishers.map((p) => (
                <tr key={p.name} className="border-t border-rule">
                  <td className="p-3 font-bold">{p.name}</td>
                  <td className="p-3 text-muted-foreground">{p.lang}</td>
                  <td className="p-3">{p.reach}</td>
                  <td className="p-3 text-muted-foreground">{p.cities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-head text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          Plus 9,988 regional, district and evening dailies — ask for the full list by state.
        </p>
      </Section>

      {/* Ad types */}
      <Section id="ad-types" kicker="Page 3 · Rate card" title="Types of newspaper advertising">
        <div className="grid gap-px border border-ink bg-ink md:grid-cols-3">
          {adTypes.map((a) => (
            <article key={a.name} className="bg-card p-6">
              <h3 className="text-2xl leading-tight font-bold">{a.name}</h3>
              <p className="mt-1 font-head text-[0.7rem] uppercase tracking-[0.2em] text-stamp">
                {a.price}
              </p>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">
                {a.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Comparison */}
      <Section
        id="compare"
        kicker="Page 4 · Editorial"
        title="Why Newspaper Advertising Still Deserves a Place in Your Media Mix"
      >
        <p className="mb-6 font-body text-sm text-muted-foreground">
          A comparison of newspaper advertising with other media channels.
        </p>
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="divide-y divide-rule border-y border-ink">
            {media.map((m) => (
              <div key={m.channel} className="grid gap-3 py-5 md:grid-cols-[180px_1fr_1fr]">
                <h3 className="font-head text-sm uppercase tracking-[0.2em]">{m.channel}</h3>
                <p className="font-body text-sm text-muted-foreground italic">{m.weakness}</p>
                <p className="font-body text-sm font-bold">{m.print}</p>
              </div>
            ))}
          </div>
          <figure className="border border-ink bg-card p-4">
            <img
              src={readers}
              width={1024}
              height={1024}
              loading="lazy"
              alt="A family reading the morning newspaper together"
              className="halftone w-full"
            />
            <figcaption className="mt-3 font-body text-sm">
              <strong>24 minutes.</strong> Average time an Indian reader spends with the morning
              paper — and 2.4 people read every copy.
            </figcaption>
          </figure>
        </div>

        <div className="mt-8 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {proofStats.map((s) => (
            <div key={s.label} className="bg-card p-5">
              <p className="font-display text-4xl font-black text-stamp">{s.value}</p>
              <p className="mt-2 font-head text-[0.7rem] uppercase leading-relaxed tracking-[0.15em]">
                {s.label}
              </p>
              <p className="mt-3 font-body text-xs text-muted-foreground">{s.source}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Case studies */}
      <Section id="cases" kicker="Page 5 · Results" title="Case studies from the desk">
        <div className="grid gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.head}
              className="border-2 border-ink bg-card p-6 shadow-[6px_6px_0_0_var(--color-ink)]"
            >
              <p className="font-head text-[0.65rem] uppercase tracking-[0.2em] text-stamp">
                {c.kicker}
              </p>
              <p className="mt-1 font-head text-[0.65rem] uppercase tracking-[0.15em] text-muted-foreground">
                {c.meta}
              </p>
              <h3 className="mt-2 text-2xl leading-tight font-bold">{c.head}</h3>
              <p className="mt-3 font-body text-sm text-muted-foreground">{c.body}</p>
              <div className="mt-4 border-t border-rule pt-4">
                <p className="font-head text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
                  Reported result{c.results.length > 1 ? "s" : ""}
                </p>
                <ul className="mt-2 space-y-1.5 font-body text-sm">
                  {c.results.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="text-stamp">■</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="rule-thick mt-4 flex justify-between pt-4">
                {c.stats.map(([k, v]) => (
                  <div key={v}>
                    <dt className="font-display text-xl font-bold">{k}</dt>
                    <dd className="font-head text-[0.6rem] uppercase tracking-[0.15em] text-muted-foreground">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 border-t border-rule pt-3 font-body text-xs text-muted-foreground">
                Source: {c.source}
                {c.url ? (
                  <>
                    {" · "}
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-stamp underline underline-offset-2"
                    >
                      Read original case study
                    </a>
                  </>
                ) : null}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Why SmartAds */}
      <Section
        id="why"
        kicker="Page 6 · About"
        title="Why SmartAds is the best newspaper ad agency"
      >
        <div className="grid gap-px border border-ink bg-ink md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <article key={r.n} className="bg-card p-6">
              <p className="font-display text-4xl font-black text-stamp">{r.n}</p>
              <h3 className="mt-2 text-xl font-bold">{r.t}</h3>
              <p className="mt-2 font-body text-sm text-muted-foreground">{r.d}</p>
            </article>
          ))}
        </div>
        <blockquote className="mt-8 border-l-4 border-stamp bg-card p-6 font-display text-xl italic">
          “We moved our entire Tier-2 launch budget from social to print with SmartAds. Footfall
          doubled in nine days and the cost per walk-in fell by 61%.”
          <footer className="mt-3 font-head text-[0.65rem] uppercase tracking-[0.2em] not-italic text-muted-foreground">
            — Head of Marketing, national retail chain
          </footer>
        </blockquote>
      </Section>

      {/* Lead magnet CTA */}
      <section className="border-y-2 border-ink bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="font-head text-[0.7rem] uppercase tracking-[0.3em] text-stamp">
              Classified · Free offer
            </p>
            <h2 className="mt-3 text-4xl leading-tight font-black">
              Claim the 2026 Newspaper Rate Card &amp; Circulation Report
            </h2>
            <ul className="mt-5 space-y-3 border-t border-rule pt-5 font-body text-sm">
              {[
                "Card rates vs SmartAds net rates for 300 top editions",
                "Ad size and colour options with real sample tearsheets",
                "IRS readership and ABC circulation by city and language",
                "Best-day / best-page calendar for your category",
                "A free costed plan for your budget — no obligation",
              ].map((li) => (
                <li key={li} className="flex gap-3">
                  <span className="font-head text-stamp">■</span>
                  {li}
                </li>
              ))}
            </ul>
          </div>
          <LeadForm />
        </div>
      </section>
    </div>
  );
}

function Section({
  id,
  kicker,
  title,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-rule">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="font-head text-[0.7rem] uppercase tracking-[0.3em] text-stamp">{kicker}</p>
        <h2 className="masthead-rule mt-2 mb-8 pt-3 pb-3 text-3xl leading-tight font-black sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
