import { Award, CheckCircle2 } from 'lucide-react';
import { credibilityCopy } from '@/data/content';
import Reveal from './ui/Reveal';

export default function CredibilitySection() {
  return (
    <section className="border-y border-border bg-canvas py-12 sm:py-16" aria-labelledby="credibility-heading">
      <div className="container-x">
        <Reveal>
          <div className="rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <div className="grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {credibilityCopy.eyebrow}
                </span>
                <h2
                  id="credibility-heading"
                  className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:mt-4 sm:text-4xl"
                >
                  {credibilityCopy.headlineMetric}
                </h2>
                <p className="mt-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">
                  {credibilityCopy.headlineSub}
                </p>
              </div>

              <div>
                <p className="text-sm leading-relaxed text-secondary sm:text-base md:text-lg">
                  {credibilityCopy.headlineSummary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5" aria-label="Credentials">
                  {credibilityCopy.badges.map((badge) => (
                    <li
                      key={badge}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink sm:px-4 sm:py-2 sm:text-sm"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {badge}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
