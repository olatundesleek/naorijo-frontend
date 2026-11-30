"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { twMerge } from 'tailwind-merge';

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

const buttonVariants = {
  primary:
    'border-transparent bg-brand text-white hover:enabled:bg-brand-hover',
  secondary:
    'border-button-secondary-border bg-button-secondary-background text-foreground hover:enabled:border-button-secondary-hover-border hover:enabled:bg-button-secondary-hover-background contrast-more:border-field-border-contrast',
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

export function Field({
  label,
  error,
  hint,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
}) {
  return (
    <label className='field-control flex w-full flex-col gap-[.42rem] text-[.8rem] font-bold text-field-label'>
      <span>{label}</span>
      <input
        {...props}
        className={`w-full min-h-[2.9rem] rounded-[.72rem] border border-field-border bg-surface px-[.82rem] py-[.68rem] text-[.9rem] font-normal text-foreground transition-[border-color,box-shadow] duration-150 hover:border-field-border-hover focus:border-field-border-focus focus:outline-none focus:shadow-[0_0_0_3px_var(--field-control-ring-focus)] aria-invalid:border-field-border-invalid contrast-more:border-field-border-contrast ${className || ''}`}
        aria-invalid={Boolean(error)}
      />
      {hint && (
        <small className='text-[.74rem] font-normal text-foreground-muted'>
          {hint}
        </small>
      )}
      {error && (
        <small
          className='text-[.74rem] font-normal text-field-error'
          role='alert'
        >
          {error}
        </small>
      )}
    </label>
  );
}

export function SelectField({
  label,
  children,
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className='field-control flex w-full flex-col gap-[.42rem] text-[.8rem] font-bold text-field-label'>
      <span>{label}</span>
      <select
        {...props}
        className={`w-full min-h-[2.9rem] rounded-[.72rem] border border-field-border bg-surface px-[.82rem] py-[.68rem] text-[.9rem] font-normal text-foreground transition-[border-color,box-shadow] duration-150 hover:border-field-border-hover focus:border-field-border-focus focus:outline-none focus:shadow-[0_0_0_3px_var(--field-control-ring-focus)] contrast-more:border-field-border-contrast ${className || ''}`}
      >
        {children}
      </select>
    </label>
  );
}

const noticeVariants = {
  info: 'border-notice-info-border bg-notice-info-background text-notice-info-text',
  success:
    'border-notice-success-border bg-notice-success-background text-notice-success-text',
  warning:
    'border-notice-warning-border bg-notice-warning-background text-notice-warning-text',
  error:
    'border-notice-error-border bg-notice-error-background text-notice-error-text',
} as const;

export function Notice({
  kind = "info",
  children,
}: {
  kind?: "info" | "success" | "error" | "warning";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`my-4 rounded-xl border border-solid px-4 py-[.85rem] text-[.84rem] leading-[1.55] ${noticeVariants[kind]}`}
      role={kind === 'error' ? 'alert' : 'status'}
    >
      {children}
    </div>
  );
}

export function Loading({ label = "Loading" }: { label?: string }) {
  return (
    <div
      className='flex items-center gap-[.65rem] px-2 py-[1.3rem] text-[.85rem] text-foreground-muted'
      role='status'
    >
      <span className='size-4 rounded-full border-2 border-[#dce8df] border-t-brand animate-[spin_.75s_linear_infinite]' />
      {label}…
    </div>
  );
}

export function Dialog({
  title,
  description,
  confirmLabel = "Continue",
  danger = false,
  onCancel,
  onConfirm,
}: {
  title: string;
  description: string;
  confirmLabel?: string;
  danger?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const dialogRef = useModalFocus(onCancel);
  return (
    <div
      className='fixed inset-0 z-100 grid place-items-center bg-dialog-overlay p-4 backdrop-blur-[5px]'
      role='presentation'
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <section
        ref={dialogRef}
        className='relative w-[min(100%,27rem)] max-h-[min(90vh,52rem)] overflow-auto rounded-[1.15rem] border border-dialog-border bg-surface p-[1.7rem] shadow-dialog animate-[material-in_.2s_ease-out] motion-reduce:animate-none contrast-more:border-field-border-contrast'
        role='dialog'
        aria-modal='true'
        aria-labelledby='dialog-title'
        aria-describedby='dialog-description'
        tabIndex={-1}
      >
        <button
          className='absolute top-[.8rem] right-[.9rem] grid size-8 place-items-center rounded-full border-0 bg-dialog-close p-0 text-[1.2rem] text-dialog-close-foreground'
          onClick={onCancel}
          aria-label='Close dialog'
        >
          ×
        </button>
        <p className='mt-0 mb-[.65rem] text-[.68rem] leading-[1.4] font-bold tracking-[.14em] text-dialog-eyebrow'>
          Please confirm
        </p>
        <h2
          className='mt-1 mb-[.6rem] font-[Manrope,sans-serif] text-[1.45rem] leading-[1.2] font-bold tracking-[-.04em]'
          id='dialog-title'
        >
          {title}
        </h2>
        <p
          className='my-0 text-[.87rem] leading-[1.65] text-foreground-muted'
          id='dialog-description'
        >
          {description}
        </p>
        <div className='mt-[1.2rem] flex justify-end gap-[.6rem]'>
          <Button variant='secondary' onClick={onCancel}>
            Cancel
          </Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}

export function useModalFocus(onClose: () => void) {
  const dialogRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;
    const activeDialog: HTMLElement = element;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusable = () => Array.from(activeDialog.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    ));
    focusable()[0]?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const elements = focusable();
      if (!elements.length) {
        event.preventDefault();
        activeDialog.focus();
        return;
      }
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    activeDialog.addEventListener("keydown", handleKeyDown);
    return () => {
      activeDialog.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, []);
  return dialogRef;
}

export function useConfirmation() {
  const [pending, setPending] = useState<null | { title: string; description: string; label: string; danger: boolean; action: () => void }>(null);
  const confirm = (input: { title: string; description: string; label?: string; danger?: boolean; action: () => void }) =>
    setPending({ title: input.title, description: input.description, label: input.label || "Continue", danger: Boolean(input.danger), action: input.action });
  const dialog = pending ? (
    <Dialog
      title={pending.title}
      description={pending.description}
      confirmLabel={pending.label}
      danger={pending.danger}
      onCancel={() => setPending(null)}
      onConfirm={() => { const action = pending.action; setPending(null); action(); }}
    />
  ) : null;
  return { confirm, dialog };
}

export function PageHeading({ eyebrow, title, description, action }: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className='mb-[1.6rem] flex items-end justify-between gap-6 [@media(max-width:760px)]:items-start [@media(max-width:760px)]:flex-col [@media(max-width:760px)]:gap-4'>
      <div>
        {eyebrow && (
          <p className='mb-[.65rem] text-[.68rem] leading-[1.4] tracking-[.14em] font-bold text-[#477466]'>
            {eyebrow}
          </p>
        )}
        <h1 className='m-0 font-[Manrope,sans-serif] text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.13] font-bold tracking-[-.055em] [@media(max-width:760px)]:text-[1.8rem]'>
          {title}
        </h1>
        {description && (
          <p className='mt-[.55rem] max-w-188 text-[.94rem] text-foreground-muted [@media(max-width:760px)]:text-[.83rem]'>
            {description}
          </p>
        )}
      </div>
      {action && (
        <div className='heading-action flex flex-wrap gap-[.55rem] [@media(max-width:760px)]:w-full'>
          {action}
        </div>
      )}
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className='flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9e3dc] bg-surface/56 p-8 text-center'>
      <span
        className='mb-[.8rem] grid size-[2.6rem] place-items-center rounded-full bg-[#ecf5ed] text-[1.5rem] text-(--green)'
        aria-hidden='true'
      >
        ○
      </span>
      <h2 className='m-0 font-[Manrope,sans-serif] text-[1rem] leading-normal font-bold'>
        {title}
      </h2>
      <p className='mt-[.45rem] mb-0 max-w-md text-[.84rem] text-foreground-muted'>
        {children}
      </p>
    </div>
  );
}

export function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}
