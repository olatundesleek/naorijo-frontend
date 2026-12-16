'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  useAuth,
  getCompanyMemberships,
  getPlatformMembership,
} from '@/providers/auth-provider';
import { Brand, Loading, Notice, PageHeading } from '@/components/ui';
import { errorMessage } from '@/lib/http/errors';

export function ChooseWorkspacePage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [logoutError, setLogoutError] = useState('');
  const companies = getCompanyMemberships(user);
  const platform = getPlatformMembership(user);

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [loading, user, router]);

  if (loading || !user)
    return (
      <main className='auth-page'>
        <Loading />
      </main>
    );
  return (
    <main className='min-h-screen bg-[radial-gradient(ellipse_at_50%_20%,#edf3eb_0%,#f8faf6_38%,#fbfcf9_75%)]'>
      <header className='public-header'>
        <Brand />
        <button
          type='button'
          className='text-link border-0 bg-transparent'
          onClick={() => {
            setLogoutError('');
            void logout(false).catch((reason) =>
              setLogoutError(errorMessage(reason)),
            );
          }}
        >
          Sign out <span aria-hidden='true'>↗</span>
        </button>
      </header>
      <section className='mx-auto my-16 max-w-225 px-6 max-[761px]:my-10 max-[761px]:px-[1.1rem]'>
        <PageHeading
          eyebrow='YOUR ORIGIN ACCOUNT'
          title='Where would you like to go?'
          description='Choose a workspace. Your access and role may be different in each one.'
        />
        {logoutError && <Notice kind='error'>{logoutError}</Notice>}
        {companies.length === 0 && !platform && (
          <Notice kind='warning'>
            This account does not have an active company or platform workspace.
          </Notice>
        )}
        <div className='mt-8 grid gap-[.8rem]'>
          {platform && (
            <Link
              className='flex items-center gap-4 rounded-2xl border border-[#dfe7e1] bg-white/86 px-[1.35rem] py-[1.2rem] transition-[transform,border-color,box-shadow] duration-180 hover:-translate-y-0.5 hover:border-[#a9c5b3] hover:shadow-card'
              href='/platform'
            >
              <span className='grid size-[2.7rem] shrink-0 place-items-center rounded-[.8rem] bg-[#e9e8f3] text-[1.25rem] text-[#4a4b77]'>
                ◈
              </span>
              <span className='flex min-w-0 flex-1 flex-col'>
                <b className='wrap-anywhere font-[Manrope,sans-serif] text-base font-bold'>
                  Platform administration
                </b>
                <small className='mt-[.2rem] text-[.75rem] text-foreground-muted'>
                  {platform.role.replaceAll('_', ' ')}
                </small>
              </span>
              <i className='ml-auto shrink-0 text-brand not-italic'>↗</i>
            </Link>
          )}
          {companies.map((membership, index) => {
            const companyId = membership.companyId || membership.company?.id;
            const companyName =
              membership.company?.name ||
              membership.company?.companyName ||
              `Company ${index + 1}`;
            return (
              <Link
                className={`flex items-center gap-4 rounded-2xl border border-[#dfe7e1] bg-white/86 px-[1.35rem] py-[1.2rem] transition-[transform,border-color,box-shadow] duration-180 hover:-translate-y-0.5 hover:border-[#a9c5b3] hover:shadow-card ${!companyId ? 'cursor-not-allowed opacity-[.65]' : ''}`}
                href={
                  companyId
                    ? `/workspace?company=${encodeURIComponent(companyId)}`
                    : '#'
                }
                aria-disabled={!companyId}
                key={companyId || index}
              >
                <span className='grid size-[2.7rem] shrink-0 place-items-center rounded-[.8rem] bg-[#e8f1e8] text-[1.25rem] text-[#2c634e]'>
                  ⌂
                </span>
                <span className='flex min-w-0 flex-1 flex-col'>
                  <b className='wrap-anywhere font-[Manrope,sans-serif] text-base font-bold'>
                    {companyName}
                  </b>
                  <small className='mt-[.2rem] text-[.75rem] text-foreground-muted'>
                    {membership.role.replaceAll('_', ' ')}
                  </small>
                </span>
                <i className='ml-auto shrink-0 text-brand not-italic'>↗</i>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
