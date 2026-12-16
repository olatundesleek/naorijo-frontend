'use client';

import { twMerge } from 'tailwind-merge';

const buttonVariants = {
  primary:
    'border-transparent bg-brand text-white hover:enabled:bg-brand-hover',
  secondary:
    'border-button-secondary-border bg-white/82 text-foreground hover:enabled:border-button-secondary-hover-border hover:enabled:bg-button-secondary-hover-background contrast-more:border-field-border-contrast',
  quiet: 'border-transparent bg-transparent text-brand',
  danger:
    'border-transparent bg-danger text-white hover:enabled:bg-button-danger-hover',
} as const;

export function Button({
  children,
  variant = 'primary',
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger';
}) {
  return (
    <button
      className={twMerge(
        `button-primitive inline-flex min-h-[2.9rem] items-center justify-center gap-[.7rem] rounded-[.8rem] border px-[1.15rem] py-3 text-[.87rem] leading-[1.2] font-bold transition-[background-color,border-color,color,transform] duration-180 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-[.58] ${buttonVariants[variant]}`,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
