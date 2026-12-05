import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { aboutCopy } from '@/data/content';
import { site } from '@/data/site';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function AboutSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="about" className="section bg-surface" aria-labelledby="about-heading">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <div className="order-1 lg:order-2">
          <SectionHeading label={aboutCopy.eyebrow} title={aboutCopy.heading} id="about-heading" />

          <Reveal delay={0.08} className="mt-5 space-y-4 text-[15px] leading-relaxed text-secondary sm:mt-6 sm:text-base md:text-lg">
            {aboutCopy.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-6 rounded-2xl border border-border bg-canvas p-5 sm:mt-7 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent sm:text-sm sm:normal-case sm:tracking-normal sm:text-secondary">
                {aboutCopy.approachLead}
              </p>
              <p className="mt-1.5 text-base font-bold leading-snug tracking-tight text-ink sm:text-xl">
                {aboutCopy.approachHighlight}
              </p>
            </div>

            {!standalone && (
              <div className="mt-6 sm:mt-7">
                <Link href="/contact" className="btn-primary group w-full sm:w-auto">
                  Let&apos;s Talk
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            )}
          </Reveal>
        </div>

        <Reveal className="order-2 mx-auto w-full max-w-xs sm:max-w-sm lg:order-1 lg:max-w-none">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-canvas p-3">
            <div className="relative overflow-hidden rounded-2xl bg-ink">
              <Image
                src={site.aboutVisual.src}
                alt={site.aboutVisual.alt}
                width={site.aboutVisual.width}
                height={site.aboutVisual.height}
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="mt-3 px-1.5 pb-1">
              <p className="text-sm font-bold text-ink">{site.name}</p>
              <p className="text-xs text-secondary">{site.positioning}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
