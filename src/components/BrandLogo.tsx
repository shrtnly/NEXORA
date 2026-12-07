import { cn } from '@/lib/utils';

interface BrandLogoProps {
  /** 'light' renders for light backgrounds; 'dark' renders for dark navy backgrounds */
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Vector recreation of the Innovex Digital Solutions circular growth-chart emblem
 * paired with the agency wordmark.
 */
export function BrandMark({
  tone = 'dark',
  className = 'h-9 w-9',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const strokeColor = tone === 'dark' ? '#FFFFFF' : '#071B2B';
  const fillBg = tone === 'dark' ? '#071B2B' : '#071B2B';
  const fg = '#FFFFFF';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill={fillBg} stroke={strokeColor} strokeWidth="4.5" />
      <circle cx="32" cy="32" r="24" fill={fillBg} />
      {/* Chart baseline */}
      <rect x="16" y="42.5" width="32" height="3.2" rx="1.6" fill={fg} />
      {/* Ascending bars */}
      <rect x="18.5" y="36.2" width="4.4" height="5.3" rx="1" fill={fg} />
      <rect x="24.8" y="31.5" width="4.4" height="10" rx="1" fill={fg} />
      <rect x="31.1" y="33.5" width="4.4" height="8" rx="1" fill={fg} />
      <rect x="37.4" y="25.5" width="4.4" height="16" rx="1" fill={fg} />
      {/* Upward growth arrow */}
      <path
        d="M18 32.5L26.8 24.5L32.6 28.8L44 17.5"
        stroke={fg}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38 17.2H44.4V23.6"
        stroke={fg}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BrandLogo({ tone = 'dark', compact = false, className }: BrandLogoProps) {
  const isDark = tone === 'dark';

  return (
    <span className={cn('inline-flex shrink-0 items-center gap-2 sm:gap-3', className)}>
      <BrandMark tone={tone} className={compact ? 'h-8 w-8 sm:h-9 sm:w-9' : 'h-10 w-10'} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[15px] font-extrabold tracking-[0.06em] sm:text-lg',
            isDark ? 'text-white' : 'text-ink',
          )}
        >
          INNOVEX
        </span>
        <span
          className={cn(
            'mt-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] sm:text-[9.5px] sm:tracking-[0.2em]',
            isDark ? 'text-white' : 'text-ink',
          )}
        >
          DIGITAL SOLUTIONS
        </span>
      </span>
    </span>
  );
}
