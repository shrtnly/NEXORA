import { processSteps } from '@/data/content';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function ProcessSection() {
  return (
    <section id="process" className="section border-t border-border bg-canvas" aria-labelledby="process-heading">
      <div className="container-x">
        <SectionHeading
          label="Our Process"
          title="How We Work"
          description="A structured, transparent methodology designed to move your business from strategy to measurable growth."
          id="process-heading"
        />

        <ol className="relative mt-10 grid gap-3 sm:mt-12 md:grid-cols-5 md:gap-4">
          {/* Connecting line (desktop) */}
          <span
            className="pointer-events-none absolute left-[10%] right-[10%] top-[42px] hidden h-px bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0 md:block"
            aria-hidden="true"
          />
          {processSteps.map((step, i) => {
            const isLast = i === processSteps.length - 1;
            return (
              <li key={step.number} className="relative">
                <Reveal delay={i * 0.06} className="h-full">
                  <article className="card card-hover flex h-full items-start gap-4 p-5 md:flex-col md:gap-0 md:p-6">
                    <span
                      className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full border font-mono text-xs font-bold ${
                        isLast
                          ? 'border-accent bg-accent text-white'
                          : 'border-accent/25 bg-accent/10 text-accent'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div className="min-w-0 md:mt-5">
                      <h3 className="text-base font-bold text-ink sm:text-lg">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-secondary md:mt-2">{step.description}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
