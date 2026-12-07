import type { Metadata } from 'next';
import AboutSection from '@/components/AboutSection';
import CredibilitySection from '@/components/CredibilitySection';
import FinalCTA from '@/components/FinalCTA';
import TechTools from '@/components/TechTools';
import WhyWorkWithMe from '@/components/WhyWorkWithMe';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Innovex Digital Solutions — a digital agency combining web development, SEO, digital marketing, and business operations expertise.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-canvas pb-12 pt-28 md:pb-16 md:pt-36">
        <div className="container-x">
          <p className="eyebrow">About</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Technical Execution Meets Real-World Business Understanding
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
            Helping businesses build reliable websites, rank organically and convert digital attention into real
            opportunities.
          </p>
        </div>
      </section>

      <AboutSection standalone />
      <CredibilitySection />
      <WhyWorkWithMe />
      <TechTools />
      <FinalCTA />
    </>
  );
}

