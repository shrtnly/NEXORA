import type { Metadata } from 'next';
import ContactSection from '@/components/ContactSection';
import FaqSection from '@/components/FaqSection';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a web development, SEO or digital marketing project with Innovex Digital Solutions.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-canvas pb-12 pt-28 md:pb-16 md:pt-36">
        <div className="container-x">
          <p className="eyebrow">Start a Conversation</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Let&apos;s Build Something That Grows Your Business
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
            Whether you need a new website, stronger Google visibility or a complete digital growth plan, share a few
            details below and let&apos;s discuss the right approach.
          </p>
        </div>
      </section>

      <ContactSection />
      <FaqSection />
    </>
  );
}

