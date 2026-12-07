import { Briefcase, Cpu, MessageSquare, TrendingUp } from 'lucide-react';
import { whyWorkWithMe } from '@/data/content';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const icons = [Briefcase, Cpu, TrendingUp, MessageSquare];

export default function WhyWorkWithMe() {
  return (
    <section className="section border-t border-border bg-surface" aria-labelledby="why-heading">
      <div className="container-x">
        <SectionHeading
          label="Why Innovex"
          title="Why Partner With Innovex?"
          description="Agency focus, business-first execution and one dedicated partner connecting engineering with growth."
          id="why-heading"
        />

        <div className="mt-10 grid gap-3.5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {whyWorkWithMe.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <Reveal key={item.title} delay={idx * 0.06} className="h-full">
                <article className="card card-hover flex h-full items-start gap-4 p-5 sm:flex-col sm:gap-0 sm:p-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-canvas text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 sm:mt-5">
                    <h3 className="text-base font-bold text-ink sm:text-lg">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-secondary sm:mt-2">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
