import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Loader, SmoothScroll, BackToTop, CustomCursor, ScrollProgress } from "@/components/site/Chrome";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Services } from "@/components/site/Services";
import { Showroom } from "@/components/site/Showroom";
import { Automations } from "@/components/site/Automations";
import { WhyUs } from "@/components/site/WhyUs";
import { Process } from "@/components/site/Process";
import { Pricing } from "@/components/site/Pricing";
import { Founder } from "@/components/site/Founder";
import { Contact } from "@/components/site/Contact";
import heroLg from "@/assets/hero-1920.webp";
import heroSm from "@/assets/hero-960.webp";
import heroMd from "@/assets/hero-1366.webp";
import heroXs from "@/assets/hero-640.webp";

const TITLE = "Contractor Websites & AI Receptionist | BuildrWeb";
const DESCRIPTION = "Websites for US contractors from $499 setup and $49 a month, plus an AI receptionist that answers missed calls for plumbers, roofers and electricians.";
const OG = "https://buildrweb.com/og-image.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://buildrweb.com/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG },
      { name: "twitter:image", content: OG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: "https://buildrweb.com/" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Showroom />
        <Automations />
        <WhyUs />
        <Pricing />
        <Process />
        <Founder />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
