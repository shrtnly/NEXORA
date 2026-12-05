import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectMockup from '@/components/ProjectMockup';
import { getProjectBySlug, projectsList } from '@/data/projects';

export function generateStaticParams() {
  return projectsList.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.category}`,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { caseStudy } = project;
  const related = projectsList.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <article className="bg-canvas pb-20 pt-28 md:pt-36">
        <div className="container-x">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Selected Work
          </Link>

          <header className="mt-6 max-w-4xl">
            <p className="eyebrow">{project.category}</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl">
              {project.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-secondary md:text-xl">
              {project.description}
            </p>
            {project.liveUrl && (
              <div className="mt-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Visit Live Project
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </header>

          {/* Screenshots / Interactive Visual */}
          <section className="mt-10" aria-label="Project screenshots">
            <div className="overflow-hidden rounded-3xl border border-border bg-surface">
              <div className="group">
                <ProjectMockup slug={project.slug} name={project.name} />
              </div>
            </div>
          </section>

          {/* Case Study Sections */}
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
            <div className="space-y-10">
              <section className="card p-7 md:p-9">
                <h2 className="text-xl font-bold text-ink">Project Overview</h2>
                <p className="mt-3 text-base leading-relaxed text-secondary">{caseStudy.overview}</p>
              </section>

              <section className="card p-7 md:p-9">
                <h2 className="text-xl font-bold text-ink">Challenge</h2>
                <p className="mt-3 text-base leading-relaxed text-secondary">{caseStudy.challenge}</p>
              </section>

              <section className="card p-7 md:p-9">
                <h2 className="text-xl font-bold text-ink">Approach</h2>
                <ol className="mt-4 space-y-3">
                  {caseStudy.approach.map((step, i) => (
                    <li key={step} className="flex gap-3 text-base leading-relaxed text-secondary">
                      <span className="font-mono text-sm font-bold text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="card p-7 md:p-9">
                <h2 className="text-xl font-bold text-ink">Solution</h2>
                <p className="mt-3 text-base leading-relaxed text-secondary">{caseStudy.solution}</p>
              </section>

              <section className="card p-7 md:p-9">
                <h2 className="text-xl font-bold text-ink">Result / Outcome</h2>
                <p className="mt-3 text-base leading-relaxed text-secondary">{caseStudy.outcome}</p>
                {project.measuredResults && project.measuredResults.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-border pt-4">
                    {project.measuredResults.map((res) => (
                      <li key={res} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                        <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                        {res}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>

            <aside className="space-y-6">
              <section className="card p-6">
                <h2 className="text-lg font-bold text-ink">Key Features</h2>
                <ul className="mt-4 space-y-3">
                  {project.keyFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="card p-6">
                <h2 className="text-lg font-bold text-ink">Technology</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl bg-ink p-7 text-white">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">
                  Next Step
                </p>
                <h2 className="mt-2 text-2xl font-bold leading-snug">
                  Have a similar project? Let&apos;s talk.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-accent-soft/85">
                  Tell us about your goals and let&apos;s plan a website or digital product built for results.
                </p>
                <Link
                  href="/contact"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-soft px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-white"
                >
                  Let&apos;s Talk
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </section>
            </aside>
          </div>

          <section className="mt-16 border-t border-border pt-12">
            <h2 className="text-xl font-bold text-ink">More Projects</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/work/${item.slug}`}
                  className="card card-hover flex items-center justify-between p-6"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {item.category}
                    </p>
                    <p className="mt-1.5 text-lg font-bold text-ink">{item.name}</p>
                    <p className="mt-1 text-sm text-secondary">{item.description}</p>
                  </div>
                  <ArrowRight className="ml-4 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}

