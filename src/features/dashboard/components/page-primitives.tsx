import type { ReactNode } from 'react';

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className='mb-7 max-w-216'>
      <p className='mb-2 text-[.67rem] font-extrabold uppercase tracking-[.13em] text-(--preview-accent)'>
        {eyebrow}
      </p>
      <h1 className='m-0 font-[Manrope,sans-serif] text-[1.65rem] leading-tight font-extrabold text-[#162a28] sm:text-[1.9rem]'>
        {title}
      </h1>
      <p className='mb-0 mt-2 max-w-172 text-[.9rem] leading-relaxed text-[#64716e]'>
        {description}
      </p>
    </div>
  );
}

export function PreviewPanel({
  title,
  description,
  children,
  className = '',
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-border bg-white ${className}`}
    >
      {(title || description) && (
        <div className='border-b border-border px-5 py-4 sm:px-6'>
          {title && (
            <h2 className='m-0 text-[.93rem] font-bold text-[#243b33]'>
              {title}
            </h2>
          )}
          {description && (
            <p className='mb-0 mt-1 text-[.78rem] leading-relaxed text-[#75817b]'>
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className='px-5 py-10 text-center sm:px-8'>
      <span
        className='mx-auto mb-3 grid size-10 place-items-center rounded-full bg-[#f0f4f0] text-(--preview-accent)'
        aria-hidden='true'
      >
        <span className='size-2 rounded-full bg-current' />
      </span>
      <h3 className='m-0 text-[.88rem] font-bold text-[#31443c]'>{title}</h3>
      <p className='mx-auto mb-0 mt-1.5 max-w-120 text-[.78rem] leading-relaxed text-[#75817b]'>
        {children}
      </p>
    </div>
  );
}

export function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className='flex flex-col gap-1 border-b border-border py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6'>
      <span className='text-[.8rem] font-semibold text-[#34483f]'>{label}</span>
      <span className='text-[.76rem] text-[#7c8881]'>{value}</span>
    </div>
  );
}
