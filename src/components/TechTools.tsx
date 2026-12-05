import { technologyGroups } from '@/data/content';
import Reveal from './ui/Reveal';

export default function TechTools() {
  return (
    <section className="border-t border-border bg-surface py-16 sm:py-20" aria-labelledby="tools-heading">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Technology Stack</p>
            <h2 id="tools-heading" className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Tools &amp; Technologies
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
              Modern engineering, CMS, cloud, SEO and marketing platforms chosen for speed, scalability and measurable
              growth.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {technologyGroups.map((group) => (
              <div key={group.category} className="rounded-2xl border border-border bg-canvas/70 p-5 sm:p-6">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={group.category}>
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
