'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { LuChevronRight, LuMenu, LuX } from 'react-icons/lu';
import { companyNavigation } from '@/features/company-dashboard/navigation';
import { platformNavigation } from '@/features/platform-dashboard/navigation';
import { Brand } from '@/components/ui';
import type { DashboardNavigationGroup } from '@/features/dashboard/navigation-types';
import { useAuth } from '@/providers/auth-provider';

type DashboardShellProps = {
  identity: 'company' | 'platform';
  children: ReactNode;
};

const identityLabels = {
  company: 'Company workspace',
  platform: 'Platform administration',
};

export function DashboardShell({ identity, children }: DashboardShellProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isPlatform = identity === 'platform';
  const navigation: DashboardNavigationGroup[] = isPlatform
    ? platformNavigation
    : companyNavigation;
  const basePath = isPlatform ? '/platform' : '/workspace';
  const companyId = isPlatform ? '' : searchParams.get('company') || '';
  const navigationHref = (href: string) =>
    companyId ? `${href}?company=${encodeURIComponent(companyId)}` : href;
  const activeItem = navigation
    .flatMap((group) => group.items)
    .find(
      (item) =>
        pathname === item.href ||
        (item.href !== basePath && pathname.startsWith(`${item.href}/`)),
    );

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMobileOpen(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileOpen]);

  const sidebar = (
    <aside
      id='dashboard-navigation'
      aria-label={`${identityLabels[identity]} navigation`}
      className={`fixed inset-y-0 left-0 z-50 flex w-[min(17rem,86vw)] flex-col border-r border-border px-4 pb-4 pt-5 transition-[translate,visibility] duration-300 ease-out md:sticky md:top-0 md:h-screen md:w-auto md:visible md:translate-x-0 md:pointer-events-auto md:delay-[0ms,0ms] ${mobileOpen ? 'visible translate-x-0 pointer-events-auto delay-[0ms,0ms]' : 'invisible -translate-x-full pointer-events-none delay-[0ms,300ms]'} ${isPlatform ? 'bg-[#f7f6fb]' : 'bg-[#f6f9f5]'}`}
    >
      <div className='flex items-start justify-between gap-3 px-1 pb-5'>
        <div
          className='flex min-w-0 items-center gap-3'
          aria-label='Florintech Academy home'
        >
          <Brand />
        </div>
        <button
          className='grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-white text-[#64716e] md:hidden'
          type='button'
          onClick={() => setMobileOpen(false)}
          aria-label='Close navigation'
        >
          <LuX aria-hidden='true' size={18} />
        </button>
      </div>

      <div
        className={`mb-4 rounded-lg border px-3 py-2.5 ${isPlatform ? 'border-[#dfdeef] bg-[#eeedf7]' : 'border-[#dfe8df] bg-[#edf4eb]'}`}
      >
        <span
          className={`block text-[.6rem] font-bold uppercase tracking-[.13em] ${isPlatform ? 'text-[#69678c]' : 'text-[#64806d]'}`}
        >
          Dashboard
        </span>
        <span
          className={`mt-1 block text-[.8rem] font-bold ${isPlatform ? 'text-[#4d4b75]' : 'text-[#234c3f]'}`}
        >
          {identityLabels[identity]}
        </span>
      </div>

      <nav
        className='min-h-0 flex-1 overflow-y-auto'
        aria-label='Dashboard sections'
      >
        {navigation.map((group) => (
          <div className='mb-5' key={group.label}>
            <h2 className='mb-1.5 px-2 text-[.61rem] font-extrabold uppercase tracking-[.12em] text-[#89948d]'>
              {group.label}
            </h2>
            <ul className='m-0 list-none space-y-0.5 p-0'>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeItem?.href === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={navigationHref(item.href)}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-10 items-center gap-3 rounded-lg px-2.5 text-[.8rem] font-semibold transition-colors ${isActive ? (isPlatform ? 'bg-[#e7e6f4] text-[#494772]' : 'bg-[#e5efe5] text-[#164b3d]') : 'text-[#68766f] hover:bg-white/75 hover:text-[#263f36]'}`}
                    >
                      <Icon
                        aria-hidden='true'
                        size={17}
                        className={
                          isActive
                            ? isPlatform
                              ? 'text-[#53517c]'
                              : 'text-[#165b4c]'
                            : 'text-[#829088]'
                        }
                      />
                      <span className='min-w-0 flex-1'>{item.label}</span>
                      {isActive && (
                        <span
                          className={`size-1.5 rounded-full ${isPlatform ? 'bg-[#53517c]' : 'bg-[#165b4c]'}`}
                          aria-hidden='true'
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className='grid gap-1 border-t border-border pt-3'>
        <Link
          href='/account'
          className='rounded-lg px-2.5 py-2 text-[.72rem] font-semibold text-[#68766f] hover:bg-white/75 hover:text-[#263f36]'
        >
          Account settings
        </Link>
        <button
          type='button'
          onClick={() => void logout(false)}
          className='rounded-lg px-2.5 py-2 text-left text-[.72rem] font-semibold text-[#68766f] hover:bg-white/75 hover:text-[#263f36]'
        >
          Sign out
        </button>
      </div>
    </aside>
  );

  return (
    <div
      className={`min-h-screen bg-background text-foreground md:grid md:grid-cols-[17rem_minmax(0,1fr)] ${isPlatform ? '[--preview-accent:#53517c]' : '[--preview-accent:#165b4c]'}`}
    >
      {sidebar}
      {mobileOpen && (
        <button
          type='button'
          className='fixed inset-0 z-40 cursor-default border-0 bg-[#15221e]/35 md:hidden'
          aria-label='Close navigation menu'
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className='min-w-0'>
        <header className='sticky top-0 z-30 flex h-[4.15rem] items-center justify-between border-b border-border bg-[rgba(251,252,249,.92)] px-4 backdrop-blur-md sm:px-6 lg:px-9'>
          <div className='flex min-w-0 items-center gap-3'>
            <button
              type='button'
              className='grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-white text-[#53645b] md:hidden'
              aria-label='Open navigation'
              aria-controls='dashboard-navigation'
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <LuMenu aria-hidden='true' size={19} />
            </button>
            <div className='flex min-w-0 items-center gap-2 text-[.76rem]'>
              <span className='hidden truncate text-[#89938d] sm:inline'>
                {identityLabels[identity]}
              </span>
              <LuChevronRight
                aria-hidden='true'
                size={14}
                className='hidden shrink-0 text-[#a2aaa5] sm:block'
              />
              <span className='truncate font-bold text-[#2c4038]'>
                {activeItem?.label ?? 'Overview'}
              </span>
            </div>
          </div>
          <div className='ml-3 flex items-center gap-2'>
            <Link
              href='/account'
              className='hidden rounded-lg border border-border px-2.5 py-1.5 text-[.65rem] font-bold text-[#607168] sm:inline-flex'
            >
              Account
            </Link>
            <button
              type='button'
              onClick={() => void logout(false)}
              className='rounded-lg border border-border px-2.5 py-1.5 text-[.65rem] font-bold text-[#607168]'
            >
              Sign out
            </button>
          </div>
        </header>
        <main className='mx-auto w-full max-w-352 px-4 py-7 sm:px-6 sm:py-9 lg:px-9 lg:py-10'>
          {children}
        </main>
      </div>
    </div>
  );
}
