import type { Metadata } from 'next';
import FinalCTA from '@/components/FinalCTA';
import WorkSection from '@/components/WorkSection';

export const metadata: Metadata = {
  title: 'Selected Work',
  description:
    'Explore websites, SaaS platforms and business digital experiences engineered by Innovex Digital Solutions.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-border bg-surface pb-12 pt-28 md:pb-16 md:pt-36">
        <div className="container-x">
          <p className="eyebrow">Portfolio</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Websites, SaaS Products &amp; Business Platforms
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
            Each project is structured around clarity, fast performance, search discoverability and practical business
            utility.
          </p>
        </div>
      </section>

      <WorkSection />
      <FinalCTA />
    </>
  );
}

