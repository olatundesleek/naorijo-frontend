'use client';

export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className='mb-[1.6rem] flex items-end justify-between gap-6 [@media(max-width:760px)]:items-start [@media(max-width:760px)]:flex-col [@media(max-width:760px)]:gap-4'>
      <div>
        {eyebrow && (
          <p className='mb-[.65rem] text-[.68rem] leading-[1.4] tracking-[.14em] font-bold text-eyebrow'>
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
