import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FinalCTA from '@/components/FinalCTA';
import { blogPosts, getBlogPostBySlug } from '@/data/blog';
import { site } from '@/data/site';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      authors: [site.name],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="bg-canvas pb-16 pt-28 md:pt-36">
        <div className="container-x max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Articles
          </Link>

          <header className="mt-6 border-b border-border pb-8">
            <p className="eyebrow">{post.category}</p>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-secondary">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {post.readTime}
              </span>
              <span>By {site.name}</span>
            </div>
          </header>

          <div className="mt-10 space-y-10">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-2xl font-bold text-ink">{sec.heading}</h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-secondary">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-2xl border border-border bg-surface p-6">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-14 border-t border-border pt-10">
            <h2 className="text-xl font-bold text-ink">Continue Reading</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="card card-hover flex flex-col justify-between p-5"
                >
                  <div>
                    <span className="font-mono text-[11px] font-medium text-accent">{r.category}</span>
                    <p className="mt-2 text-base font-bold text-ink">{r.title}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                    Read Article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>

      <FinalCTA />
    </>
  );
}

