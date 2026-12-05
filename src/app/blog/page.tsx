import type { Metadata } from 'next';
import BlogCatalog from '@/components/BlogCatalog';
import FinalCTA from '@/components/FinalCTA';

export const metadata: Metadata = {
  title: 'Blog & Digital Growth Insights',
  description:
    'Practical articles on web development, SEO, digital marketing, website strategy and business growth.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-border bg-surface pb-12 pt-28 md:pb-16 md:pt-36">
        <div className="container-x">
          <p className="eyebrow">Insights &amp; Guides</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Practical Guides on Websites, SEO &amp; Digital Growth
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
            Actionable insights to help businesses build stronger websites, rank better on Google and convert more
            visitors into customers.
          </p>
        </div>
      </section>

      <section className="section bg-canvas">
        <div className="container-x">
          <BlogCatalog />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

