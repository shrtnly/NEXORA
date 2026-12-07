import { Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="container-x py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="min-w-0">
            <Link href="/" aria-label={`${site.name} — Home`}>
              <BrandLogo tone="dark" />
            </Link>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-soft sm:text-sm">
              {site.positioning}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              Helping businesses build high-performing websites, strengthen their digital presence, and grow
              organically.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 min-[380px]:grid-cols-2 md:contents">
            <nav className="min-w-0" aria-label="Footer navigation">
              <p className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-soft">
                Navigation
              </p>
              <ul className="space-y-2.5">
                {site.footerNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-white/75 transition-colors hover:text-accent-soft">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="min-w-0">
              <p className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-soft">
                Connect
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={site.phoneHref}
                    className="flex min-w-0 items-center gap-2 text-sm text-white/75 transition-colors hover:text-accent-soft"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span className="truncate">{site.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 items-center gap-2 text-sm text-white/75 transition-colors hover:text-accent-soft"
                  >
                    <Linkedin className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span className="truncate">LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex min-w-0 items-center gap-2 text-sm text-white/75 transition-colors hover:text-accent-soft"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span className="truncate">{site.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 items-center gap-2 text-sm text-white/75 transition-colors hover:text-accent-soft"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span className="truncate">WhatsApp</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:mt-12 sm:flex-row sm:items-center">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>{site.role}</p>
        </div>
      </div>
    </footer>
  );
}
