import { ArrowRight, Check, Code2, Megaphone, Search } from 'lucide-react';
import Link from 'next/link';
import { servicesList } from '@/data/services';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const serviceIcons = {
  'web-development': Code2,
  seo: Search,
  'digital-marketing': Megaphone,
} as const;

export default function ServicesSection() {
  return (
    <section id="services" className="section border-t border-border bg-canvas" aria-labelledby="services-heading">
      <div className="container-x">
        <SectionHeading
          label="Our Services"
          title="What We Can Help You With"
          description="From building your website to improving your visibility and generating more opportunities."
          id="services-heading"
        />

        <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
          {servicesList.map((service, i) => {
            const Icon = serviceIcons[service.slug];
            return (
              <Reveal key={service.slug} delay={i * 0.08} className="h-full">
                <article className="card card-hover group flex h-full flex-col p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-canvas text-accent transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-border bg-canvas px-3 py-1 font-mono text-[11px] font-medium text-secondary">
                      Service {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-ink sm:mt-6 sm:text-2xl">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">{service.description}</p>

                  <ul className="mt-5 grid grid-cols-1 gap-x-3 gap-y-2 border-t border-border pt-5 min-[360px]:grid-cols-2 lg:grid-cols-1">
                    {service.services.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs font-medium text-ink/90 sm:text-sm">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <Link
                      href={`/services/${service.slug}`}
                      className="group/link flex w-full items-center justify-between rounded-xl border border-border bg-canvas px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent/30 hover:bg-accent/[0.05] hover:text-accent"
                    >
                      <span>{service.cta}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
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
