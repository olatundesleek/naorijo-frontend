'use client';

import Link from 'next/link';
import { cn, Seal } from '@/components/marketing/ui';

export function BrandMark({
  className,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span
      className={cn(
        'grid size-8 place-items-center rounded-lg bg-brand text-brand-mark-foreground',
        className,
      )}
      aria-hidden='true'
    >
      <Seal className={cn('size-5', iconClassName)} />
    </span>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      className='inline-flex shrink-0 items-center gap-2.5 text-lg font-semibold tracking-tight text-foreground'
      href='/'
      aria-label='Naorijo home'
    >
      <BrandMark />
      {!compact && (
        <span>
          NAORIJO<span className='text-brand-period'>.</span>
        </span>
      )}
    </Link>
  );
}
