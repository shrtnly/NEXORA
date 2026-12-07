import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { finalCtaCopy } from '@/data/content';
import { site } from '@/data/site';
import Reveal from './ui/Reveal';

export default function FinalCTA() {
  return (
    <section className="section bg-canvas" aria-labelledby="final-cta-heading">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-5 py-12 text-center text-white sm:px-12 sm:py-16 md:py-24">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/30 blur-[110px]"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-soft">
                Start Growing Online
              </p>
              <h2
                id="final-cta-heading"
                className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl"
              >
                {finalCtaCopy.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-accent-soft/85 md:text-lg">
                {finalCtaCopy.description}
              </p>

              <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent-soft px-6 py-3.5 text-sm font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  {finalCtaCopy.primaryButton}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?intent=consultation"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-accent-soft/30 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-soft/60 hover:bg-accent/25"
                >
                  {finalCtaCopy.secondaryButton}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-accent-soft/85">
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                  {site.email}
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                  {site.whatsappLabel}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

