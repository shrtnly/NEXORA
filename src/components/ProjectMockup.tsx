import type { ProjectSlug } from '@/data/projects';

function WindowFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-[90%] flex-col overflow-hidden rounded-t-xl border border-b-0 border-border bg-surface">
      <div className="flex items-center gap-1.5 border-b border-border bg-canvas px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-zinc-300" />
        <span className="h-2 w-2 rounded-full bg-zinc-300" />
        <span className="h-2 w-2 rounded-full bg-zinc-300" />
        <span className="ml-2 truncate font-mono text-[10px] text-secondary">{url}</span>
      </div>
      <div className="flex-1 overflow-hidden p-3.5">{children}</div>
    </div>
  );
}

function TalentoMockup() {
  const roles = [
    ['Head of Operations', 'Executive Search', 'bg-accent/10 text-accent'],
    ['Senior Product Designer', 'Active Role', 'bg-emerald-50 text-emerald-700'],
    ['Finance Controller', 'Shortlisting', 'bg-amber-50 text-amber-700'],
  ];
  return (
    <WindowFrame url="talento / executive-search">
      <div className="space-y-2">
        {roles.map(([title, status, badge]) => (
          <div
            key={title}
            className="flex items-center justify-between rounded-lg border border-border bg-canvas/60 px-3 py-2"
          >
            <span className="text-[11px] font-semibold text-ink">{title}</span>
            <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${badge}`}>{status}</span>
          </div>
        ))}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {['Applied', 'Review', 'Interview'].map((col) => (
            <div key={col} className="rounded-lg border border-border bg-canvas p-2">
              <div className="text-[9px] font-medium text-secondary">{col}</div>
              <div className="mt-1.5 h-2 w-3/4 rounded bg-zinc-200" />
              <div className="mt-1 h-2 w-1/2 rounded bg-zinc-200/70" />
            </div>
          ))}
        </div>
      </div>
    </WindowFrame>
  );
}

function ShrtnlyMockup() {
  return (
    <WindowFrame url="shrtnly.app / analytics">
      <div className="space-y-2.5">
        <div className="flex gap-1.5">
          <div className="flex h-7 flex-1 items-center rounded-lg border border-border bg-canvas px-2.5 font-mono text-[10px] text-secondary">
            https://yourcompany.com/offer…
          </div>
          <div className="grid h-7 place-items-center rounded-lg bg-ink px-3 text-[10px] font-semibold text-white">
            Shorten
          </div>
        </div>
        <div className="grid grid-cols-[1fr_64px] gap-2.5">
          <div className="rounded-lg border border-border bg-canvas p-2.5">
            <div className="text-[9px] font-medium text-secondary">Link engagement</div>
            <svg viewBox="0 0 180 48" className="mt-1.5 h-10 w-full" aria-hidden="true">
              <path
                d="M0 40 L26 32 L54 36 L82 22 L110 26 L142 12 L180 6"
                fill="none"
                stroke="#167D8D"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="grid place-items-center rounded-lg border border-border bg-canvas">
            <div className="grid h-10 w-10 grid-cols-4 grid-rows-4 gap-0.5">
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    [0, 1, 2, 4, 7, 9, 10, 12, 14, 15].includes(i) ? 'bg-ink' : 'bg-transparent'
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

function BeeLessonMockup() {
  return (
    <WindowFrame url="beelesson / micro-learning">
      <div className="grid grid-cols-[1.1fr_0.9fr] gap-2.5">
        <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-amber-800">
            Lesson · Career Skills
          </p>
          <div className="mt-2 h-2 w-4/5 rounded bg-amber-900/20" />
          <div className="mt-1.5 h-2 w-3/5 rounded bg-amber-900/15" />
          <div className="mt-3 space-y-1.5">
            <div className="h-4 rounded border border-amber-300 bg-white" />
            <div className="h-4 rounded border border-amber-200/80 bg-white/70" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-lg border border-border bg-canvas p-2.5">
            <div className="text-[9px] text-secondary">Honey Drops</div>
            <div className="mt-0.5 text-sm font-bold text-ink">Reward Streak</div>
          </div>
          <div className="rounded-lg border border-border bg-canvas p-2.5">
            <div className="text-[9px] text-secondary">Consistency</div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-zinc-200">
              <div className="h-full w-3/4 rounded-full bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

function TravelMockup() {
  return (
    <WindowFrame url="traveltreasure / services">
      <div className="space-y-2.5">
        <div className="flex flex-wrap gap-1">
          {['Flights', 'Visa', 'Hotels', 'Corporate'].map((t, i) => (
            <span
              key={t}
              className={`rounded-full px-2.5 py-0.5 text-[9px] font-semibold ${
                i === 0 ? 'bg-ink text-white' : 'bg-canvas text-secondary border border-border'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-lg border border-border bg-canvas p-3">
          <div>
            <div className="text-[9px] text-secondary">Departure</div>
            <div className="text-sm font-bold text-ink">DAC</div>
          </div>
          <div className="h-px w-10 bg-accent/50" />
          <div className="text-right">
            <div className="text-[9px] text-secondary">Destination</div>
            <div className="text-sm font-bold text-ink">Global</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {['Air Tickets', 'Visa Desk', 'Packages'].map((s) => (
            <div key={s} className="rounded-lg border border-border bg-canvas px-2 py-2 text-[9px] font-medium text-ink">
              {s}
            </div>
          ))}
        </div>
      </div>
    </WindowFrame>
  );
}

function EliteMockup() {
  return (
    <WindowFrame url="eliteiconic / corporate">
      <div className="space-y-2.5">
        <div className="rounded-lg border border-border bg-ink p-3 text-white">
          <div className="h-1.5 w-16 rounded bg-accent-soft" />
          <div className="mt-2 h-2.5 w-3/4 rounded bg-white/90" />
          <div className="mt-1.5 h-2 w-1/2 rounded bg-white/40" />
          <div className="mt-3 inline-block rounded-full bg-white px-2.5 py-0.5 text-[8px] font-semibold text-ink">
            Request Consultation
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Advisory', 'Solutions', 'Trust'].map((k) => (
            <div key={k} className="rounded-lg border border-border bg-canvas p-2 text-[9px] font-semibold text-ink">
              {k}
            </div>
          ))}
        </div>
      </div>
    </WindowFrame>
  );
}

function ToothFixMockup() {
  return (
    <WindowFrame url="toothfix / dental-clinic">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-2.5">
          <div>
            <div className="text-[11px] font-bold text-ink">Modern Dental Care</div>
            <div className="text-[9px] text-secondary">Gentle treatments · Local clinic</div>
          </div>
          <span className="rounded-full bg-ink px-2.5 py-1 text-[8px] font-semibold text-white">
            Book Visit
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {['Implants', 'Whitening', 'Checkups'].map((t) => (
            <div key={t} className="rounded-lg border border-border bg-canvas p-2 text-center text-[9px] font-medium text-ink">
              {t}
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border bg-canvas px-2.5 py-1.5 text-[9px] text-secondary">
          Open Sat–Thu · Location &amp; Directions
        </div>
      </div>
    </WindowFrame>
  );
}

const bgTints: Record<ProjectSlug, string> = {
  talento: 'from-[#B9E4E8]/60 to-canvas',
  shrtnly: 'from-[#167D8D]/15 to-canvas',
  beelesson: 'from-[#B9E4E8]/45 to-canvas',
  'travel-treasure': 'from-[#B9E4E8]/65 to-canvas',
  'elite-iconic': 'from-[#071B2B]/12 to-canvas',
  'toothfix-dental-clinic': 'from-[#167D8D]/20 to-canvas',
};

export default function ProjectMockup({ slug, name }: { slug: ProjectSlug; name: string }) {
  return (
    <div
      role="img"
      aria-label={`Product interface preview for ${name}`}
      className={`relative h-52 w-full overflow-hidden border-b border-border bg-gradient-to-br ${bgTints[slug]} pt-5 sm:h-60 sm:pt-6`}
    >
      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {slug === 'talento' && <TalentoMockup />}
        {slug === 'shrtnly' && <ShrtnlyMockup />}
        {slug === 'beelesson' && <BeeLessonMockup />}
        {slug === 'travel-treasure' && <TravelMockup />}
        {slug === 'elite-iconic' && <EliteMockup />}
        {slug === 'toothfix-dental-clinic' && <ToothFixMockup />}
      </div>
    </div>
  );
}

