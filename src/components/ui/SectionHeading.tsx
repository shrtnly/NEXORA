import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Reveal from './Reveal';

interface SectionHeadingProps {
  label?: string;
  title: ReactNode;
  description?: string;
  id?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
  id,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn(align === 'center' && 'mx-auto text-center', className)}>
      {label && <p className="eyebrow mb-3">{label}</p>}
      <h2 id={id} className={cn('h2', align === 'center' ? 'mx-auto max-w-3xl' : 'max-w-3xl')}>
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed text-secondary md:text-lg',
            align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

