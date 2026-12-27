import { useRef } from "react";
import { Gauge, Workflow, PhoneCall, Code2, PanelsTopLeft } from "lucide-react";
import { gsap, EASE_OUT, useScrollFx } from "@/lib/motion";
import { SectionIntro } from "./primitives";
import { TRADES } from "@/lib/trades";
import { POSTS } from "@/lib/posts";

const SERVICES = [
  { n: "01", Icon: PanelsTopLeft, title: "WordPress Websites", body: "Fast, SEO-ready websites that are easy to edit. Keep your pages current and turn visitors into estimate requests.", tag: "Easy to edit" },
  { n: "02", Icon: Code2, title: "AI-Powered Website Development", body: "Custom designs delivered faster with AI-assisted development. Every page is structured around getting you more calls.", tag: "Custom builds" },
  { n: "03", Icon: PhoneCall, title: "AI Receptionist", body: "Answer calls around the clock, take bookings and capture lead details. An AI voice agent that keeps your business reachable when you cannot pick up.", tag: "Always answering" },
  { n: "04", Icon: Workflow, title: "Business Automations", body: "Connect lead capture, confirmations, reminders and CRM updates. Follow up consistently without the repetitive admin.", tag: "Connected workflows" },
  { n: "05", Icon: Gauge, title: "Local SEO and Speed", body: "Local SEO foundations, Google Business Profile guidance and websites built to target 95+ PageSpeed. Help local customers find you and load pages quickly.", tag: "Local SEO & speed" },
];

export function Services() {
  const ref = useRef<HTMLElement>(null);

  // Effect: rows sweep in from the left; the icon spins into place and the text follows in sequence.
  useScrollFx(ref, ({ q }) => {
    q("[data-service]").forEach((row) => {
      const timeline = gsap.timeline({ defaults: { ease: EASE_OUT }, scrollTrigger: { trigger: row, start: "top 90%", once: true } });
      timeline
        .from(row, { opacity: 0, x: -70, duration: 1.4 }, 0)
        .from(row.querySelectorAll("[data-service-icon]"), { rotate: -90, scale: 0.4, duration: 1.5 }, 0.1)
        .from(row.querySelectorAll("[data-service-text]"), { opacity: 0, y: 22, duration: 1.2, stagger: 0.08 }, 0.2);
    });
  });

  return (
    <section ref={ref} id="services" className="section-y">
      <div className="container-x">
        <SectionIntro index="01 / 07" label="Capabilities" variant="rise" title={[{ text: "Websites, voice and automation," }, { text: "engineered to work together.", tone: "stroke" }]} copy="Fast websites, AI voice agents and connected automations for US contractors and local service businesses. One system to capture requests, answer calls and follow up." />
        <div className="mt-20 border-t border-border">
          {SERVICES.map(({ n, Icon, title, body, tag }) => (
            <article key={title} data-service className="group grid gap-6 border-b border-border py-9 transition-colors hover:bg-card/50 md:grid-cols-[80px_1fr_1fr_auto] md:items-center md:px-5">
              <p data-service-text className="font-mono text-[10px] text-faint">{n}</p>
              <div className="flex items-center gap-4"><span data-service-icon className="inline-flex"><Icon size={22} strokeWidth={1.3} className="text-primary" /></span><h3 data-service-text className="font-display text-xl uppercase md:text-2xl">{title}</h3></div>
              <p data-service-text className="max-w-lg text-sm leading-6 text-muted-foreground">{body}</p>
              <span data-service-text className="font-mono text-[9px] uppercase tracking-[.14em] text-primary">{tag}</span>
            </article>
          ))}
        </div>
        <nav aria-label="Websites by trade" className="mt-10">
          <p className="font-mono text-[11px] uppercase tracking-[.12em] text-muted-foreground">Websites by trade</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {TRADES.map((t) => (
              <li key={t.slug}><a href={`/${t.slug}`} className="inline-block border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[.08em] text-primary hover:border-primary">Websites for {t.plural}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Latest articles" className="mt-10">
          <p className="font-mono text-[11px] uppercase tracking-[.12em] text-muted-foreground"><a href="/blog" className="hover:text-primary">From the blog</a></p>
          <ul className="mt-4 space-y-2">
            {POSTS.map((p) => <li key={p.slug}><a href={`/blog/${p.slug}`} className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline">{p.title}</a></li>)}
          </ul>
        </nav>
      </div>
    </section>
  );
}
