import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { BackToTop, CustomCursor, ScrollProgress, SmoothScroll } from "@/components/site/Chrome";
import { POSTS } from "@/lib/posts";

const TITLE = "Blog | Website and Local SEO Advice for UK Tradespeople | BuildrWeb";
const DESCRIPTION = "Plain-English advice for UK plumbers, electricians, roofers and locksmiths on websites, local SEO, Google Business Profile and getting more enquiries.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://buildrweb.com/blog" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://buildrweb.com/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://buildrweb.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://buildrweb.com/blog" }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="relative overflow-hidden pt-36 pb-28">
        <div className="grid-field absolute inset-0 opacity-20" aria-hidden />
        <div className="container-x relative">
          <p className="label-eyebrow">Blog</p>
          <h1 className="mt-8 font-display text-[clamp(2.8rem,9vw,8rem)] uppercase leading-[.9]">Advice for<br /><span className="text-stroke">tradespeople.</span></h1>
          <p className="mt-10 max-w-2xl text-base leading-7 text-muted-foreground">{DESCRIPTION}</p>
          <ul className="mt-16 border-t border-border">
            {POSTS.map((post) => (
              <li key={post.slug} className="border-b border-border">
                <a href={`/blog/${post.slug}`} className="group grid gap-3 py-8 md:grid-cols-[160px_1fr] md:items-baseline">
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-faint">{post.date} / {post.read}</p>
                  <div>
                    <h2 className="font-display text-2xl uppercase transition-colors group-hover:text-primary md:text-3xl">{post.title}</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{post.description}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
