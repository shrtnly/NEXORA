'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '@/data/content';
import { cn } from '@/lib/utils';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section border-t border-border bg-canvas" aria-labelledby="faq-heading">
      <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <SectionHeading
          label="FAQ"
          title="Frequently Asked Questions"
          description="Clear answers on services, timelines, SEO support and how we can work together."
          id="faq-heading"
        />

        <Reveal delay={0.08}>
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="rounded-2xl border border-border bg-surface transition-colors">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-ink"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 text-secondary transition-transform duration-300',
                          isOpen && 'rotate-180 text-accent',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={`faq-panel-${idx}`} className="border-t border-border px-6 pb-5 pt-4">
                      <p className="text-sm leading-relaxed text-secondary sm:text-base">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

