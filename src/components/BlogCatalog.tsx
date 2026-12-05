'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { blogCategories, blogPosts, type BlogCategory } from '@/data/blog';
import { cn } from '@/lib/utils';

type Filter = 'All' | BlogCategory;

export default function BlogCatalog() {
  const [active, setActive] = useState<Filter>('All');

  const filtered =
    active === 'All' ? blogPosts : blogPosts.filter((post) => post.category === active);

  const filters: Filter[] = ['All', ...blogCategories];

  return (
    <div>
      <div
        role="group"
        aria-label="Filter articles by category"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {filters.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
              active === cat
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-surface text-secondary hover:border-ink/20 hover:text-ink',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <article key={post.slug} className="card card-hover flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between text-xs text-secondary">
              <span className="font-mono font-medium text-accent">{post.category}</span>
              <span>{post.readTime}</span>
            </div>
            <h2 className="mt-3.5 text-lg font-bold leading-snug text-ink sm:mt-4 sm:text-xl">
              <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-accent">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-secondary">{post.excerpt}</p>
            <div className="mt-auto pt-5 sm:pt-6">
              <Link
                href={`/blog/${post.slug}`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                Read Article
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
