import { createFileRoute, notFound } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { BackToTop, CustomCursor, ScrollProgress, SmoothScroll } from "@/components/site/Chrome";
import { getPost } from "@/lib/posts";

const OG = "https://buildrweb.com/og-image.jpg";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    const post = loaderData;
    if (!post) return {};
    const url = `https://buildrweb.com/blog/${post.slug}`;
    const title = `${post.title} | BuildrWeb`;
    return {
      meta: [
        { title },
        { name: "description", content: post.description },
        { property: "og:title", content: title },
        { property: "og:description", content: post.description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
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
            "@type": "Article",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.date,
            inLanguage: "en-US",
            mainEntityOfPage: url,
            image: OG,
            author: { "@id": "https://buildrweb.com/#org" },
            publisher: { "@id": "https://buildrweb.com/#org" },
          }),
        },
      ],
    };
  },
  component: PostPage,
});

function PostPage() {
  const post = Route.useLoaderData();
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="relative overflow-hidden pt-36 pb-28">
        <div className="grid-field absolute inset-0 opacity-20" aria-hidden />
        <article className="container-x relative max-w-3xl">
          <p className="label-eyebrow"><a href="/blog">Blog</a></p>
          <h1 className="mt-8 font-display text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-[.95]">{post.title}</h1>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[.14em] text-faint">{post.date} / {post.read}</p>
          <div className="mt-12 space-y-5">
            {post.blocks.map((b, i) => (
              <section key={i}>
                {b.h2 ? <h2 className="mt-10 font-display text-2xl uppercase md:text-3xl">{b.h2}</h2> : null}
                {b.p.map((t, j) => <p key={j} className="mt-4 text-base leading-7 text-muted-foreground">{t}</p>)}
                {b.list ? <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-muted-foreground">{b.list.map((li) => <li key={li}>{li}</li>)}</ul> : null}
              </section>
            ))}
          </div>
          {post.source ? (
            <p className="mt-10 text-sm leading-6 text-muted-foreground">Source: <a href={post.source.href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{post.source.text}</a></p>
          ) : null}
          <div className="mt-16 border border-border p-8">
            <p className="font-display text-2xl uppercase">Want a site that gets found?</p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">BuildrWeb builds fast local websites, AI receptionists and automations for US contractors.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={post.cta.href} className="button-primary">{post.cta.text}</a>
              <a href="/blog" className="button-ghost">More articles</a>
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
