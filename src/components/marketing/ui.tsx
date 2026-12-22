import Link from 'next/link';
import type { ComponentProps, CSSProperties, KeyboardEvent } from 'react';
import { twMerge } from 'tailwind-merge';

/** Merge class names. If the project already has a `cn`, use that instead. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return twMerge(classes.filter(Boolean).join(' '));
}

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('mx-auto w-[min(72.5rem,calc(100%-2rem))]', className)}
      {...props}
    />
  );
}

export function MarketingContainer({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}
      {...props}
    />
  );
}

export type PillToggleOption = { id: string; label: string; badge?: string };

export function PillToggle({
  options,
  value,
  onChange,
  className,
}: {
  options: PillToggleOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  const selectedIndex = options.findIndex((option) => option.id === value);
  const usesResponsiveGrid = options.length > 2;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const currentIndex = options.findIndex(
      (option) => option.id === event.currentTarget.dataset.optionId,
    );
    let nextIndex: number | undefined;

    if (event.key === 'ArrowRight')
      nextIndex = (currentIndex + 1) % options.length;
    if (event.key === 'ArrowLeft')
      nextIndex = (currentIndex - 1 + options.length) % options.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = options.length - 1;

    if (nextIndex !== undefined && options.length > 0) {
      event.preventDefault();
      onChange(options[nextIndex].id);
      event.currentTarget.parentElement
        ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
        [nextIndex]?.focus();
    }
  }

  return (
    <div
      role='tablist'
      aria-orientation='horizontal'
      className={cn(
        'relative isolate grid w-fit max-w-full rounded-full border border-border bg-background p-1',
        usesResponsiveGrid && 'grid-cols-2 auto-rows-fr sm:grid-cols-4',
        className,
      )}
      style={
        usesResponsiveGrid
          ? undefined
          : {
              gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`,
            }
      }
    >
      {selectedIndex >= 0 && (
        <span
          aria-hidden='true'
          className={cn(
            'pointer-events-none absolute left-1 rounded-full bg-(--green-dark) transition-transform duration-300 ease-layout motion-reduce:transition-none',
            usesResponsiveGrid
              ? 'top-1 h-[calc((100%-0.5rem)/2)] w-[calc((100%-0.5rem)/2)] transform-[translate(var(--pill-x),var(--pill-y))] sm:inset-y-1 sm:h-auto sm:w-(--pill-wide-size) sm:transform-[translateX(var(--pill-wide-x))]'
              : 'inset-y-1',
          )}
          style={
            usesResponsiveGrid
              ? ({
                  '--pill-x': `${(selectedIndex % 2) * 100}%`,
                  '--pill-y': `${Math.floor(selectedIndex / 2) * 100}%`,
                  '--pill-wide-x': `${selectedIndex * 100}%`,
                  '--pill-wide-size': 'calc((100% - 0.5rem) / 4)',
                } as CSSProperties)
              : {
                  width: `calc((100% - 0.5rem) / ${options.length})`,
                  transform: `translateX(${selectedIndex * 100}%)`,
                }
          }
        />
      )}
      {options.map((option, index) => (
        <button
          key={option.id}
          type='button'
          role='tab'
          aria-selected={index === selectedIndex}
          tabIndex={
            index === selectedIndex || (selectedIndex < 0 && index === 0)
              ? 0
              : -1
          }
          data-option-id={option.id}
          onClick={() => onChange(option.id)}
          onKeyDown={handleKeyDown}
          className={cn(
            'relative z-10 inline-flex min-h-12 min-w-0 cursor-pointer items-center justify-center gap-2 whitespace-normal rounded-full px-3 py-2 text-center text-sm leading-tight font-semibold transition-colors duration-200 motion-reduce:transition-none sm:min-h-0 sm:px-4',
            index === selectedIndex
              ? 'text-white'
              : 'text-foreground hover:bg-surface',
          )}
        >
          {option.label}
          {option.badge && (
            <span
              className={cn(
                'text-xs',
                index === selectedIndex
                  ? 'text-white/75'
                  : 'text-foreground-muted',
              )}
            >
              {option.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

const trustSealVariants = {
  verified: 'text-notice-success-text',
  warning: 'text-notice-warning-text',
  brand: 'text-brand',
};

export function TrustSeal({
  variant = 'brand',
  className,
  ...props
}: Omit<ComponentProps<'svg'>, 'color'> & {
  variant?: keyof typeof trustSealVariants;
}) {
  const label =
    variant === 'verified'
      ? 'Verified'
      : variant === 'warning'
        ? 'Warning'
        : 'Brand';

  return (
    <svg
      viewBox='0 0 40 40'
      role='img'
      aria-label={`${label} security seal`}
      className={cn('size-8', trustSealVariants[variant], className)}
      fill='none'
      {...props}
    >
      <path
        d='M20 2.5 23 6l5-.8 1.2 4.8 4.7 2-1.6 4.8 3.8 3.2-3.8 3.2 1.6 4.8-4.7 2L28 34l-5-.8-3 4.3-3-4.3-5 .8-1.2-4.8-4.7-2 1.6-4.8L2 20l3.7-3.2-1.6-4.8 4.7-2L10 5.2l5 .8z'
        fill='currentColor'
        fillOpacity='.12'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinejoin='round'
      />
      {variant === 'verified' ? (
        <path
          d='m13.5 20.5 4.2 4.2 9-9'
          stroke='currentColor'
          strokeWidth='2.2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      ) : variant === 'warning' ? (
        <path
          d='M20 13v8m0 4h.01'
          stroke='currentColor'
          strokeWidth='2.2'
          strokeLinecap='round'
        />
      ) : (
        <path
          d='M20 13v14m-7-7h14m-12-5 10 10m0-10L15 25'
          stroke='currentColor'
          strokeWidth='1.3'
          strokeLinecap='round'
        />
      )}
    </svg>
  );
}

export function SectionEyebrow({
  className,
  ...props
}: ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-brand-soft/40 px-3 py-1 text-[.68rem] font-bold uppercase tracking-wider text-eyebrow',
        className,
      )}
      {...props}
    />
  );
}

/** Concentric-ring seal: the page's one recurring motif. Decorative. */
export function Seal({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 40 40'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
      aria-hidden='true'
      className={cn('size-7', className)}
    >
      <circle cx='20' cy='20' r='17' />
      <circle cx='20' cy='20' r='11' />
      <circle cx='20' cy='20' r='4' />
      <path d='M20 3v34M3 20h34M8 8l24 24M32 8L8 32' opacity='.45' />
    </svg>
  );
}

/**
 * Placeholder wordmark built from the theme's brand-mark tokens.
 * Swap for your real logo component if you have one.
 */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight',
        onDark ? 'text-white' : 'text-foreground',
      )}
    >
      <span className='grid size-8 place-items-center rounded-lg bg-brand text-brand-mark-foreground'>
        <Seal className='size-5' />
      </span>
      <span>
        NAORIJO<span className='text-brand-period'>.</span>
      </span>
    </span>
  );
}

const variants = {
  solid: 'bg-brand text-white hover:bg-brand-hover focus-visible:outline-brand',
  accent:
    'bg-accent text-on-accent hover:bg-accent/80 focus-visible:outline-accent',
  outline:
    'border-foreground/70 text-foreground hover:bg-foreground hover:text-background focus-visible:outline-brand',
  ghost:
    'border-white/40 text-white hover:bg-white hover:text-on-accent focus-visible:outline-accent',
};

export function ButtonLink({
  variant = 'solid',
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof variants }) {
  return (
    <Link
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg border border-transparent px-5 py-3 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
