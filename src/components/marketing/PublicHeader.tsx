import Link from 'next/link';
import { Logo } from './ui';
import ThemeToggle from './ThemeToggle';

export default function PublicHeader({
  actionHref = '/',
  actionLabel = 'Back to Naorijo',
}: {
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <header className='relative z-10 flex min-h-16 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8'>
      <Link href='/' aria-label='Naorijo home' className='shrink-0'>
        <Logo />
      </Link>
      <div className='ml-auto flex shrink-0 items-center gap-2 sm:gap-4'>
        <ThemeToggle compact />
        <Link
          className='shrink-0 text-sm font-semibold text-foreground-muted transition-colors hover:text-brand'
          href={actionHref}
        >
          {actionLabel}
        </Link>
      </div>
    </header>
  );
}
