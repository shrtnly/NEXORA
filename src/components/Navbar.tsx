'use client';

import { ArrowRight, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import BrandLogo from '@/components/BrandLogo';
import { site } from '@/data/site';
import { useHeaderVisibility } from '@/hooks/useNav';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const pathname = usePathname();
  const { visible, scrolled } = useHeaderVisibility();
  const [open, setOpen] = useState(false);

  const isVisible = visible || open;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ease-in-out',
        isVisible ? 'translate-y-0' : '-translate-y-full',
        open
          ? 'border-white/10 bg-ink'
          : scrolled
            ? 'border-white/10 bg-ink/95 backdrop-blur-xl'
            : 'border-white/10 bg-ink/90 backdrop-blur-md',
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-2 sm:h-[4.25rem] sm:gap-4" aria-label="Primary">
        <Link
          href="/"
          className="min-w-0 shrink-0 transition-opacity hover:opacity-90"
          aria-label={`${site.name} — Home`}
        >
          <BrandLogo tone="dark" compact />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                    active ? 'bg-white/10 text-white' : 'text-white/75 hover:text-accent-soft',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/contact"
            className="hidden items-center whitespace-nowrap rounded-full bg-accent-soft px-3.5 py-2 text-xs font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white min-[420px]:inline-flex sm:px-4 sm:text-sm"
          >
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/15 active:scale-95 lg:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <>
          <div
            className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-ink/60 backdrop-blur-[2px] lg:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-menu"
            className="fade-up relative z-10 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-ink lg:hidden"
          >
            <div className="container-x pb-6 pt-3">
              <ul className="grid gap-1" aria-label="Mobile navigation">
                {site.nav.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors',
                          active
                            ? 'bg-accent/25 text-accent-soft'
                            : 'text-white/90 hover:bg-white/[0.06] active:bg-white/10',
                        )}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span className="h-2 w-2 rounded-full bg-accent-soft" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4 text-white/35" aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/blog"
                    onClick={() => setOpen(false)}
                    aria-current={isActive('/blog') ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors',
                      isActive('/blog')
                        ? 'bg-accent/25 text-accent-soft'
                        : 'text-white/90 hover:bg-white/[0.06] active:bg-white/10',
                    )}
                  >
                    <span>Blog</span>
                    {isActive('/blog') ? (
                      <span className="h-2 w-2 rounded-full bg-accent-soft" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4 text-white/35" aria-hidden="true" />
                    )}
                  </Link>
                </li>
              </ul>

              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-accent-soft px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-white"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-accent-soft/40"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-accent-soft/40"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-accent-soft/40"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
