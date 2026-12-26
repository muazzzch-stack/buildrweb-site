import { PRICES } from "@/lib/trades";
import { SectionIntro } from "./primitives";

const PLANS = [
  { name: "Website", price: PRICES.setup, unit: "once", body: "Design and setup of your website, built for phones with local SEO basics." },
  { name: "Hosting and maintenance", price: PRICES.monthly, unit: "per month", body: "Hosting, maintenance and small changes for your website." },
  { name: "AI receptionist", price: `+${PRICES.voice}`, unit: "per month", body: `Optional. Answers calls you miss. ${PRICES.minutes} minutes included, then ${PRICES.extraMinute} per extra minute.` },
  { name: "AI automations", price: PRICES.automation, unit: "per month + setup fee", body: `Follow-ups, reminders and alerts. The setup fee is agreed before work starts. Extra minutes are ${PRICES.automationMinute} each.` },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-y border-b border-border">
      <div className="container-x">
        <SectionIntro index="05 / 08" label="Pricing" title={[{ text: "Simple prices," }, { text: "in US dollars.", tone: "primary" }]} copy="One setup fee, then a monthly fee." />
        <div className="mt-20 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-4">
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
