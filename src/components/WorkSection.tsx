import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { projectsList } from '@/data/projects';
import ProjectMockup from './ProjectMockup';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function WorkSection({ showViewAll = false }: { showViewAll?: boolean }) {
  return (
    <section id="work" className="section bg-canvas" aria-labelledby="work-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <SectionHeading
            label="Portfolio"
            title="Selected Work"
            description="A selection of websites, digital products and platforms built by Innovex Digital Solutions."
            id="work-heading"
          />
          {showViewAll && (
            <Link href="/work" className="btn-secondary group w-full shrink-0 sm:w-auto">
              View All Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsList.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.06} className="h-full">
              <article className="card card-hover group flex h-full flex-col overflow-hidden">
                <Link href={`/work/${project.slug}`} className="block focus:outline-none">
                  <ProjectMockup slug={project.slug} name={project.name} />
                </Link>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-accent sm:text-[11px]">
                      {project.category}
                    </p>
                    <span className="font-mono text-xs text-secondary/70">{project.number}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-ink sm:mt-2.5 sm:text-xl">
                    <Link href={`/work/${project.slug}`} className="transition-colors hover:text-accent">
                      {project.name}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-secondary">{project.description}</p>

                  <div className="mt-auto pt-5">
                    <Link
                      href={`/work/${project.slug}`}
                      className="group/btn flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <span>View Project</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
