import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { blogPosts } from '@/data/blog';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function BlogPreview() {
  const recent = blogPosts.slice(0, 3);

  return (
    <section className="section border-t border-border bg-surface" aria-labelledby="blog-preview-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            label="Insights"
            title="Digital Growth Insights"
            description="Practical guides on web development, SEO and turning online traffic into business enquiries."
            id="blog-preview-heading"
          />
          <Link href="/blog" className="btn-secondary group w-full shrink-0 sm:w-auto">
            Read All Articles
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {recent.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.06} className="h-full">
              <article className="card card-hover flex h-full flex-col p-6">
                <div className="flex items-center justify-between text-xs text-secondary">
                  <span className="font-mono font-medium text-accent">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-ink">
                  <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-accent">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary">{post.excerpt}</p>
                <div className="mt-auto pt-6">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

