import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactSection from '@/components/ContactSection';
import { getServiceBySlug, servicesList } from '@/data/services';
import { site } from '@/data/site';

export function generateStaticParams() {
  return servicesList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    provider: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    description: service.seoDescription,
    url: `${site.url}/services/${service.slug}`,
  };

  const otherServices = servicesList.filter((s) => s.slug !== service.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-border bg-canvas pb-16 pt-28 md:pb-20 md:pt-36">
        <div className="container-x">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Services
          </Link>

          <p className="eyebrow mt-6 block">Service {service.number} · {service.title}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            {service.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary md:text-lg">
            {service.overview}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#contact" className="btn-primary group">
              Start a {service.title} Project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link href="/work" className="btn-secondary">
              View Selected Work
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="card p-7 md:p-9">
            <h2 className="text-2xl font-bold text-ink">What&apos;s Included</h2>
            <p className="mt-2 text-sm text-secondary">
              Core capabilities covered under {service.title}:
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.services.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-7 md:p-9">
            <h2 className="text-2xl font-bold text-ink">Ideal For</h2>
            <p className="mt-2 text-sm text-secondary">
              Who benefits most from this service:
            </p>
            <ul className="mt-6 space-y-3">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-x mt-12">
          <h2 className="text-2xl font-bold text-ink">How We Deliver Value</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {service.deliverables.map((d) => (
              <div key={d.title} className="rounded-2xl border border-border bg-canvas p-6">
                <h3 className="text-lg font-bold text-ink">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{d.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="container-x mt-14 border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-secondary">
            Explore Other Services
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="card card-hover flex items-center justify-between p-5"
              >
                <div>
                  <p className="font-mono text-xs text-accent">Service {other.number}</p>
                  <p className="mt-1 text-lg font-bold text-ink">{other.title}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-secondary" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection defaultService={service.title} />
    </>
  );
}

