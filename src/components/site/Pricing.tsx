import { PRICES } from "@/lib/trades";
import { SectionIntro } from "./primitives";

const PLANS = [
  { name: "Website", price: PRICES.setup, unit: "once", body: "Design and setup of your website, built for phones with local SEO basics." },
  { name: "Hosting and changes", price: PRICES.monthly, unit: "per month", body: "Hosting for your website and small changes when you need them." },
  { name: "AI receptionist", price: `+${PRICES.voice}`, unit: "per month", body: `Optional. Answers calls you miss. ${PRICES.minutes} minutes included, then ${PRICES.extraMinute} per extra minute.` },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-y border-b border-border">
      <div className="container-x">
        <SectionIntro index="05 / 08" label="Pricing" title={[{ text: "Simple prices," }, { text: "in US dollars.", tone: "primary" }]} copy="One setup fee, then a monthly fee. Automations are quoted separately before any work starts." />
        <div className="mt-20 grid gap-px border border-border bg-border md:grid-cols-3">
          {PLANS.map((plan) => (
            <article key={plan.name} className="bg-background p-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[.14em] text-primary">{plan.name}</h3>
              <p className="mt-6 font-display text-5xl md:text-6xl">{plan.price}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[.14em] text-faint">{plan.unit}</p>
              <p className="mt-6 text-sm leading-6 text-muted-foreground">{plan.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
