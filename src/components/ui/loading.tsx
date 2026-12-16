'use client';

export function Loading({ label = 'Loading' }: { label?: string }) {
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
