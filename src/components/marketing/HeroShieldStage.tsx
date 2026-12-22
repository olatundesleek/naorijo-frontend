'use client';

import { useEffect, useState } from 'react';
import { FiCheck, FiMapPin } from 'react-icons/fi';
import { cn } from './ui';

export default function HeroShieldStage() {
  const [showAuthenticity, setShowAuthenticity] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setShowAuthenticity((current) => !current);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <figure
      aria-label='An individually sealed product with live verification telemetry'
      className='relative isolate mx-auto aspect-square w-full max-w-152 overflow-visible'
    >
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-[8%] rounded-full bg-brand-soft/25 blur-3xl'
      />
      <div
        aria-hidden='true'
        className='bg-tech-grid pointer-events-none absolute inset-[4%] rounded-full opacity-50'
      />
      <div
        aria-hidden='true'
        className='absolute inset-[10%] rounded-full border border-brand/15 bg-surface/35'
      />

      <svg
        aria-hidden='true'
        viewBox='0 0 460 440'
        className='absolute inset-[5%] size-[90%] animate-orbit-spin overflow-visible motion-reduce:animate-none'
      >
        <ellipse
          cx='230'
          cy='220'
          rx='194'
          ry='82'
          fill='none'
          stroke='var(--green)'
          strokeOpacity='.38'
          strokeWidth='1.25'
          strokeDasharray='3 8'
        />
        <circle cx='424' cy='220' r='5' fill='var(--lime)' />
        <circle cx='36' cy='220' r='3' fill='var(--mint)' />
      </svg>

      <svg
        aria-hidden='true'
        viewBox='0 0 460 440'
        className='absolute inset-[6%] size-[88%] animate-pulse-shield overflow-visible drop-shadow-[0_0_16px_color-mix(in_srgb,var(--lime)_24%,transparent)] motion-reduce:animate-none'
      >
        <path
          d='M230 43 359 94v101c0 92-52 151-129 202-77-51-129-110-129-202V94z'
          fill='var(--mint)'
          fillOpacity='.035'
          stroke='var(--lime)'
          strokeOpacity='.78'
          strokeWidth='1.75'
        />
        <path
          d='M230 64 339 107v88c0 75-40 128-109 175-69-47-109-100-109-175v-88z'
          fill='none'
          stroke='var(--mint)'
          strokeOpacity='.62'
          strokeWidth='1'
          strokeDasharray='4 7'
        />
      </svg>

      <div className='absolute inset-[12%] transform-[perspective(900px)_rotateX(8deg)_rotateY(-9deg)] drop-shadow-[0_24px_38px_rgba(16,72,60,0.22)]'>
        <svg
          role='img'
          aria-label='Isometric product package with an active Naorijo token seal'
          viewBox='0 0 460 440'
          className='size-full overflow-visible animate-float-slow motion-reduce:animate-none'
        >
          <defs>
            <linearGradient id='package-front' x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0' stopColor='#1d443c' />
              <stop offset='1' stopColor='#14332d' />
            </linearGradient>
            <linearGradient id='package-side' x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0' stopColor='#10483c' />
              <stop offset='1' stopColor='#165b4c' />
            </linearGradient>
            <linearGradient id='package-top' x1='0' y1='0' x2='0.8' y2='1'>
              <stop offset='0' stopColor='#26584e' />
              <stop offset='1' stopColor='#1d443c' />
            </linearGradient>
            <filter
              id='package-shadow'
              x='-30%'
              y='-30%'
              width='160%'
              height='180%'
            >
              <feGaussianBlur stdDeviation='14' />
            </filter>
          </defs>

          <ellipse
            cx='230'
            cy='359'
            rx='112'
            ry='26'
            fill='var(--green-dark)'
            opacity='.22'
            filter='url(#package-shadow)'
          />
          <path
            d='m230 82 132 68-132 70-132-70z'
            fill='url(#package-top)'
            stroke='var(--line)'
            strokeWidth='1.5'
          />
          <path
            d='M98 150 230 220v143L98 291z'
            fill='url(#package-front)'
            stroke='var(--line)'
            strokeWidth='1.5'
          />
          <path
            d='m230 220 132-70v141l-132 72z'
            fill='url(#package-side)'
            stroke='var(--line)'
            strokeWidth='1.5'
          />

          <path
            d='m146 177 84 45v92l-84-45z'
            fill='var(--brand-soft)'
            fillOpacity='.24'
          />
          <path
            d='m166 187 44 24v7l-44-24zm0 18 44 24v5l-44-24zm0 16 29 16v5l-29-16z'
            fill='var(--green)'
            fillOpacity='.72'
          />
          <text
            x='158'
            y='280'
            fill='#f7fff9'
            fontFamily='sans-serif'
            fontSize='13'
            fontWeight='700'
            letterSpacing='1.5'
            transform='matrix(.86 .46 0 1 0 0)'
          >
            NAORIJO
          </text>
          <path d='m230 220 132-70' stroke='var(--mint)' strokeOpacity='.55' />
          <path d='m230 220 132 71' stroke='var(--mint)' strokeOpacity='.28' />

          <path
            d='m265 225 41-22 41 22-41 22z'
            fill='var(--surface)'
            stroke='var(--lime)'
            strokeWidth='1.5'
          />
          <circle cx='306' cy='224' r='14' fill='var(--green)' />
          <path
            d='m299 224 5 5 10-11'
            fill='none'
            stroke='var(--brand-mark-foreground)'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2.5'
          />
          <text
            x='280'
            y='260'
            fill='var(--brand-mark-foreground)'
            fontFamily='monospace'
            fontSize='8'
            fontWeight='700'
            letterSpacing='1'
          >
            NJ-204
          </text>

          <path
            d='M297 195h44'
            stroke='var(--lime)'
            strokeLinecap='round'
            strokeWidth='1.5'
            opacity='.7'
          />
          <path
            d='M297 270h28m-28 9h19'
            stroke='var(--mint)'
            strokeLinecap='round'
            strokeWidth='1.5'
            opacity='.6'
          />
        </svg>
      </div>

      <div
        aria-hidden='true'
        className='pointer-events-none absolute left-[55%] top-[48%] z-10 h-[15%] w-[19%] overflow-hidden rounded-full'
      >
        <span className='absolute inset-x-0 top-0 h-px animate-scan-beam bg-accent shadow-[0_0_10px_var(--lime),0_0_24px_var(--lime)] motion-reduce:animate-none' />
      </div>

      <div className='absolute left-0 top-[14%] z-20 flex max-w-[76%] items-center gap-2.5 rounded-xl border border-border bg-surface/95 px-3 py-2.5 shadow-card backdrop-blur-md sm:left-[1%] sm:px-4 sm:py-3'>
        <span className='size-2.5 shrink-0 rounded-full bg-brand-soft shadow-[0_0_0_4px_color-mix(in_srgb,var(--mint)_40%,transparent)]' />
        <span className='text-xs font-semibold text-foreground sm:text-sm'>
          Batch #NJ-204 <span className='text-foreground-muted'>•</span>{' '}
          <span className='whitespace-nowrap'>10,000 Units</span>
        </span>
      </div>

      <div className='absolute right-0 top-[66%] z-20 flex max-w-[76%] items-center gap-2.5 rounded-xl border border-border bg-surface/95 px-3 py-2.5 shadow-card backdrop-blur-md sm:right-[1%] sm:px-4 sm:py-3'>
        <span className='grid size-7 shrink-0 place-items-center rounded-full bg-notice-success-background text-notice-success-text'>
          <FiCheck aria-hidden='true' className='size-4' />
        </span>
        <span className='text-xs font-semibold leading-snug text-foreground sm:text-sm'>
          Cryptographic Seal <span className='text-foreground-muted'>•</span>{' '}
          <span className='text-notice-success-text'>Active</span>
        </span>
      </div>

      <div className='absolute bottom-[8%] left-0 z-20'>
        <div className='flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3 py-2 shadow-card backdrop-blur-md sm:px-4'>
          <FiMapPin
            aria-hidden='true'
            className='size-3.5 shrink-0 text-brand'
          />
          <span
            aria-live='off'
            className={cn(
              'text-xs font-semibold transition-all duration-500 sm:text-sm',
              showAuthenticity ? 'translate-y-0 opacity-100' : 'translate-y-0',
            )}
          >
            {showAuthenticity ? 'Authenticity 100%' : 'Lagos • Verified'}
          </span>
          <span className='size-1.5 shrink-0 animate-pulse rounded-full bg-brand motion-reduce:animate-none' />
        </div>
      </div>
    </figure>
  );
}
