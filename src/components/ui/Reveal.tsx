import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: ReactNode;
  /** Kept for API compatibility; staggering is handled by scroll position. */
  delay?: number;
  className?: string;
  y?: number;
}

/**
 * Zero-JS scroll reveal using CSS scroll-driven animations (see `.reveal` in globals.css).
 * Content is always visible by default — browsers without support, no-JS visitors,
 * crawlers and reduced-motion users simply see the final state.
 */
export default function Reveal({ children, className, y }: RevealProps) {
  const style = y !== undefined ? ({ '--reveal-y': `${y}px` } as CSSProperties) : undefined;
  return (
    <div className={cn('reveal', className)} style={style}>
      {children}
    </div>
  );
}
