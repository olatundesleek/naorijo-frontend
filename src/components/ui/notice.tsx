'use client';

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
  kind = 'info',
  children,
}: {
  kind?: 'info' | 'success' | 'error' | 'warning';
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
