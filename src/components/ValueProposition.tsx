import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Megaphone,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { valuePropCopy } from '@/data/content';
import Reveal from './ui/Reveal';

const pillarIcons = [Globe, Search, Megaphone];
const flowIcons = [Globe, Search, TrendingUp, Users, Sparkles];

export default function ValueProposition() {
  return (
    <section
      className="section border-y border-border bg-surface"
      aria-labelledby="value-prop-heading"
    >
      <div className="container-x">
        {/* Section Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">{valuePropCopy.eyebrow}</p>
          <h2 id="value-prop-heading" className="h2 mt-3 mx-auto">
            {valuePropCopy.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-secondary sm:text-base md:text-lg">
            {valuePropCopy.lead}
          </p>
        </Reveal>

        {/* 3 Strategic Pillars Grid */}
        <div className="relative mt-10 grid gap-4 sm:mt-12 lg:grid-cols-3 lg:gap-6">
          {valuePropCopy.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <Reveal key={pillar.step} delay={idx * 0.06} className="relative h-full">
                <article className="card card-hover flex h-full flex-col justify-between bg-canvas/60 p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                        {pillar.step} · {pillar.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-ink sm:text-xl">{pillar.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold text-ink sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{pillar.solves}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Connected 5-Stage Growth Pipeline Banner */}
        <Reveal className="mt-6 sm:mt-8">
          <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8 md:p-10">
            <div
              className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-accent/25 blur-[90px]"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-soft">
                  {valuePropCopy.pipelineTitle}
                </p>
                <span className="font-mono text-xs text-accent-soft/75">
                  Website + SEO + Marketing = Growth
                </span>
              </div>

              <ol
                className="mt-5 grid gap-2.5 sm:mt-6 sm:grid-cols-5 sm:gap-3"
                aria-label="Website to business growth pipeline"
              >
                {valuePropCopy.flow.map((item, idx) => {
                  const Icon = flowIcons[idx];
                  const isLast = idx === valuePropCopy.flow.length - 1;
                  return (
                    <li key={item.label} className="relative flex items-center gap-2">
                      <div
                        className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 sm:h-full sm:flex-col sm:items-start sm:justify-between sm:p-4 ${
                          isLast
                            ? 'border-accent bg-accent text-white'
                            : 'border-white/10 bg-white/[0.04] text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3 sm:w-full sm:justify-between">
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                              isLast ? 'bg-white/20 text-white' : 'bg-white/[0.07] text-accent-soft'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span
                            className={`hidden font-mono text-[11px] font-bold sm:inline ${
                              isLast ? 'text-white/90' : 'text-zinc-400'
                            }`}
                          >
                            {item.step}
                          </span>
                          <div className="sm:hidden">
                            <p className="text-xs font-extrabold tracking-wider">{item.label}</p>
                            <p
                              className={`text-[11px] ${
                                isLast ? 'text-white/90' : 'text-zinc-400'
                              }`}
                            >
                              {item.detail}
                            </p>
                          </div>
                        </div>

                        <div className="hidden sm:mt-4 sm:block">
                          <p className="text-xs font-extrabold tracking-wider">{item.label}</p>
                          <p
                            className={`mt-0.5 text-xs ${
                              isLast ? 'text-white/90' : 'text-zinc-400'
                            }`}
                          >
                            {item.detail}
                          </p>
                        </div>

                        <span
                          className={`font-mono text-xs font-bold sm:hidden ${
                            isLast ? 'text-white' : 'text-accent-soft'
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>

                      {!isLast && (
                        <ArrowRight
                          className="hidden h-4 w-4 shrink-0 text-accent-soft/70 lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:mt-8 sm:flex-row sm:items-center">
                <p className="text-sm font-medium text-zinc-300">{valuePropCopy.ctaPrompt}</p>
                <div className="flex flex-col gap-2.5 min-[400px]:flex-row sm:items-center">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-soft sm:text-sm"
                  >
                    {valuePropCopy.ctaPrimary}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.1] sm:text-sm"
                  >
                    {valuePropCopy.ctaSecondary}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
