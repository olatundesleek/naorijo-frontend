'use client';

import Link from 'next/link';

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      className='brand inline-flex items-center gap-[.55rem] font-[Manrope,sans-serif] text-[1.5rem] leading-none font-extrabold tracking-[-.08em]'
      href='/'
      aria-label='Origin home'
    >
      <span
        className='brand-mark grid size-8 place-items-center rounded-[.7rem] bg-brand pr-[.1rem] pb-1 text-[1.72rem] leading-none font-extrabold tracking-widest text-brand-mark-foreground'
        aria-hidden='true'
      >
        o
      </span>
      {!compact && (
        <span>
          origin<span className='brand-period text-brand-period'>.</span>
        </span>
      )}
    </Link>
  );
}
