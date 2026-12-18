import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { BackToTop, CustomCursor, ScrollProgress, SmoothScroll } from "@/components/site/Chrome";
import { TRADES, type Trade } from "@/lib/trades";

const OG = "https://buildrweb.com/og-image.jpg";

export function tradeHead(trade: Trade) {
  const url = `https://buildrweb.com/${trade.slug}`;
  return {
    meta: [
      { title: trade.title },
      { name: "description", content: trade.description },
      { property: "og:title", content: trade.title },
      { property: "og:description", content: trade.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: `Websites for ${trade.plural}`,
              serviceType: `Website design for ${trade.plural}`,
              provider: { "@id": "https://buildrweb.com/#org" },
              areaServed: { "@type": "Country", name: "United Kingdom" },
              description: trade.description,
              offers: { "@type": "Offer", priceCurrency: "GBP", price: "350", description: "Setup fee. £39 per month for hosting and maintenance." },
            },
            {
              "@type": "FAQPage",
              mainEntity: trade.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://buildrweb.com/" },
                { "@type": "ListItem", position: 2, name: `Websites for ${trade.plural}`, item: url },
              ],
            },
          ],
        }),
      },
    ],
  };
}

export function TradePage({ trade }: { trade: Trade }) {
  const others = TRADES.filter((t) => t.slug !== trade.slug);
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="relative overflow-hidden pt-36 pb-28">
        <div className="grid-field absolute inset-0 opacity-20" aria-hidden />
        <div className="container-x relative">
          <p className="label-eyebrow">UK trades / Websites</p>
          <h1 className="mt-8 font-display text-[clamp(2.8rem,9vw,8rem)] uppercase leading-[.9]">
            {trade.h1[0]}<br /><span className="text-stroke">{trade.h1[1]}</span>
          </h1>
          <p className="mt-10 max-w-2xl text-base leading-7 text-muted-foreground">{trade.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="/#contact" className="button-primary">Get a free quote</a>
            <a href={trade.demo.href} {...(trade.demo.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="button-ghost">{trade.demo.label}</a>
          </div>

          <section className="mt-28 border-t border-border pt-10">
            <p className="label-eyebrow">What your customers search for</p>
            <h2 className="mt-6 max-w-3xl font-display text-3xl uppercase leading-tight md:text-5xl">Be the {trade.singular} they find.</h2>
            <ul className="mt-8 flex flex-wrap gap-3">
              {trade.searches.map((s) => <li key={s} className="border border-border px-4 py-2 font-mono text-[11px] tracking-[.06em] text-muted-foreground">{s}</li>)}
            </ul>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground">{trade.searchNote}</p>
          </section>

          <section className="mt-28 border-t border-border pt-10">
            <p className="label-eyebrow">What you get</p>
            <div className="mt-10 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {trade.features.map((f) => (
                <article key={f.title} className="bg-background p-7">
                  <h3 className="font-display text-lg uppercase">{f.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{f.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-28 border-t border-border pt-10">
            <p className="label-eyebrow">Simple pricing</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="border border-border p-8">
                <p className="font-mono text-[11px] uppercase tracking-[.14em] text-primary">Standard WordPress site</p>
                <p className="mt-4 font-display text-5xl">£350 <span className="text-base text-muted-foreground">setup</span></p>
                <p className="mt-2 text-sm text-muted-foreground">+ £39 a month for hosting, maintenance and small edits.</p>
              </div>
              <div className="border border-border p-8">
                <p className="font-mono text-[11px] uppercase tracking-[.14em] text-primary">Premium animated site</p>
                <p className="mt-4 font-display text-5xl">£850 <span className="text-base text-muted-foreground">setup</span></p>
                <p className="mt-2 text-sm text-muted-foreground">+ £39 a month. Custom animated design, hosted and looked after by us.</p>
              </div>
            </div>
            <p className="mt-5 text-xs text-faint">{trade.demo.note}</p>
          </section>

          <section className="mt-28 border-t border-border pt-10">
            <p className="label-eyebrow">Questions {trade.plural} ask</p>
            <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
              {trade.faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none font-display text-lg uppercase marker:hidden">{f.q}</summary>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-28 border border-border p-8 md:p-12">
            <h2 className="font-display text-3xl uppercase leading-tight md:text-5xl">Ready for more {trade.singular} enquiries?</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">Tell us about your business and the area you cover. We usually reply within one working day.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/#contact" className="button-primary">Start a project</a>
              <a href="mailto:hello@buildrweb.com" className="button-ghost">hello@buildrweb.com</a>
            </div>
          </section>

          <nav aria-label="Websites for other trades" className="mt-20 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[.12em] text-muted-foreground">
            <span className="text-faint">Also for</span>
            {others.map((o) => <a key={o.slug} href={`/${o.slug}`} className="transition-colors hover:text-primary">{o.plural}</a>)}
            <a href="/blog" className="transition-colors hover:text-primary">Blog</a>
          </nav>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
