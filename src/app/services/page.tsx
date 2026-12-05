import type { Metadata } from 'next';
import FinalCTA from '@/components/FinalCTA';
import ProcessSection from '@/components/ProcessSection';
import ServicesSection from '@/components/ServicesSection';
import ValueProposition from '@/components/ValueProposition';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Web Development, SEO and Digital Marketing services designed to help businesses build visibility, generate leads and grow online.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-surface pb-12 pt-28 md:pb-16 md:pt-36">
        <div className="container-x">
          <p className="eyebrow">Services</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Web Development, SEO &amp; Digital Marketing Under One Strategy
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
            Every engagement is built around real business goals—combining fast websites, search visibility and
            conversion-focused digital marketing.
          </p>
        </div>
      </section>

      <ServicesSection />
      <ValueProposition />
      <ProcessSection />
      <FinalCTA />
    </>
  );
}

