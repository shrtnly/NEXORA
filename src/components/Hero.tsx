import { ArrowRight, BarChart3, Code2, Globe, Megaphone, Search, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { heroCopy } from '@/data/content';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
const floatStyle = (dur: string, fd: string) => ({ '--dur': dur, '--fd': fd }) as CSSProperties;

const pillarIcons = {
  development: Code2,
  seo: Search,
  marketing: Megaphone,
} as const;

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-ink pb-14 pt-24 text-white sm:pb-24 sm:pt-36 md:pb-32 md:pt-44"
      aria-labelledby="hero-heading"
    >
      {/* Animated architectural navy + teal + aqua glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="hero-orb absolute left-1/2 top-[-12%] h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-accent/30 blur-[130px]" />
        <div className="absolute bottom-[-22%] right-[-10%] h-[360px] w-[360px] rounded-full bg-accent-soft/15 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(185,228,232,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(185,228,232,0.14) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 65% 58% at 50% 38%, #000 15%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 58% at 50% 38%, #000 15%, transparent 78%)',
          }}
        />
      </div>

      {/* Subtle floating discipline icons (desktop framing) */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-6xl lg:block" aria-hidden="true">
        <div
          className="hero-float absolute left-8 top-[24%] grid h-12 w-12 place-items-center rounded-2xl border border-accent-soft/20 bg-white/[0.05] text-accent-soft backdrop-blur-md"
          style={floatStyle('6.5s', '0s')}
        >
          <Code2 className="h-5 w-5" />
        </div>
        <div
          className="hero-float absolute right-10 top-[22%] grid h-12 w-12 place-items-center rounded-2xl border border-accent-soft/20 bg-white/[0.05] text-accent-soft backdrop-blur-md"
          style={floatStyle('7.2s', '1.1s')}
        >
          <Search className="h-5 w-5" />
        </div>
        <div
          className="hero-float absolute left-14 bottom-[24%] grid h-11 w-11 place-items-center rounded-2xl border border-accent-soft/15 bg-white/[0.04] text-accent-soft/85 backdrop-blur-md"
          style={floatStyle('7.8s', '0.6s')}
        >
          <Globe className="h-5 w-5" />
        </div>
        <div
          className="hero-float absolute right-14 bottom-[26%] grid h-11 w-11 place-items-center rounded-2xl border border-accent-soft/15 bg-white/[0.04] text-accent-soft/85 backdrop-blur-md"
          style={floatStyle('6.8s', '1.8s')}
        >
          <Megaphone className="h-5 w-5" />
        </div>
        <div
          className="hero-float absolute right-[16%] top-[46%] grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-accent/20 text-accent-soft backdrop-blur-md"
          style={floatStyle('8.2s', '0.9s')}
        >
          <TrendingUp className="h-4 w-4" />
        </div>
        <div
          className="hero-float absolute left-[15%] top-[48%] grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-accent/20 text-accent-soft backdrop-blur-md"
          style={floatStyle('7.5s', '2.1s')}
        >
          <BarChart3 className="h-4 w-4" />
        </div>
      </div>

      <div className="container-x relative mx-auto max-w-4xl text-center">
        {/* Primary Headline */}
        <h1
          id="hero-heading"
          className="fade-up mx-auto max-w-4xl text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl md:text-[4.5rem] lg:text-[5rem]"
          style={delay(0)}
        >
          <span className="block">{heroCopy.headlinePrefix}</span>
          <span className="text-accent-gradient-dark mt-1 block pb-1">{heroCopy.headlineAccent}</span>
        </h1>

        {/* Supporting Statement */}
        <p
          className="fade-up mx-auto mt-5 max-w-2xl text-base leading-relaxed text-accent-soft/85 sm:mt-6 sm:text-lg md:text-xl"
          style={delay(120)}
        >
          {heroCopy.support}
        </p>

        {/* Actions */}
        <div
          className="fade-up mt-8 flex flex-col items-stretch justify-center gap-3 min-[420px]:flex-row min-[420px]:items-center sm:mt-10"
          style={delay(220)}
        >
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent-soft px-7 py-3.5 text-sm font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:text-base"
          >
            {heroCopy.primaryCta}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/work"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-accent-soft/30 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-soft/60 hover:bg-accent/25 sm:text-base"
          >
            {heroCopy.secondaryCta}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Animated Core Capabilities Row (Web Development · SEO · Digital Marketing) */}
        <ul
          className="fade-up mx-auto mt-12 grid max-w-4xl gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4"
          style={delay(320)}
          aria-label="Core agency services"
        >
          {heroCopy.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.key];
            return (
              <li key={pillar.key}>
                <Link
                  href={pillar.href}
                  className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-soft/45 hover:bg-accent/20"
                >
                  <span
                    className="hero-float grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent-soft/25 bg-accent/25 text-accent-soft transition-colors duration-300 group-hover:bg-accent-soft group-hover:text-ink"
                    style={floatStyle(`${5.8 + idx * 0.7}s`, `${idx * 0.6}s`)}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-white">{pillar.title}</span>
                    <span className="block truncate text-xs text-accent-soft/80">{pillar.subtitle}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
