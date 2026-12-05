import { MessageSquareQuote } from 'lucide-react';
import Link from 'next/link';
import { testimonials } from '@/data/testimonials';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function Testimonials() {
  if (testimonials.length === 0) {
    return (
      <section className="bg-surface py-16 md:py-20" aria-labelledby="testimonials-heading">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col items-center rounded-3xl border border-dashed border-border bg-canvas px-6 py-10 text-center sm:px-10">
              <MessageSquareQuote className="h-7 w-7 text-accent/60" aria-hidden="true" />
              <p className="eyebrow mt-4">Testimonials</p>
              <h2 id="testimonials-heading" className="mt-2 text-2xl font-bold text-ink">
                Client Feedback
              </h2>
              <p className="mt-2 text-base text-secondary">Client feedback will appear here.</p>
              <Link
                href="/work"
                className="mt-5 text-sm font-semibold text-ink underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                In the meantime, explore selected work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="section bg-surface" aria-labelledby="testimonials-heading">
      <div className="container-x">
        <SectionHeading label="Testimonials" title="Client Feedback" id="testimonials-heading" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Reveal key={t.id} className="h-full">
              <figure className="card flex h-full flex-col justify-between p-7">
                <blockquote className="text-sm leading-relaxed text-ink sm:text-base">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-ink">{t.author}</p>
                  <p className="text-xs text-secondary">
                    {t.role}
                    {t.company ? ` · ${t.company}` : ''}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
