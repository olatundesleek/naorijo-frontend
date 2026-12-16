'use client';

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
