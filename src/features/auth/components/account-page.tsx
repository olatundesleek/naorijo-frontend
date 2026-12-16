'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, userName } from '@/providers/auth-provider';
import {
  Brand,
  Button,
  Loading,
  Notice,
  PageHeading,
  useConfirmation,
} from '@/components/ui';
import { errorMessage } from '@/lib/http/errors';

export function AccountPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [logoutError, setLogoutError] = useState('');
  const { confirm, dialog } = useConfirmation();
  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [loading, user, router]);
  if (loading || !user)
    return (
      <main className='auth-page'>
        <Loading label='Loading account' />
      </main>
    );
  return (
    <main className='min-h-screen bg-[radial-gradient(ellipse_at_50%_20%,#edf3eb_0%,#f8faf6_38%,#fbfcf9_75%)]'>
      <header className='public-header'>
        <Brand />
        <a className='text-link' href='/choose-workspace'>
          Return to workspace <span aria-hidden='true'>↗</span>
        </a>
      </header>
      <section className='mx-auto my-16 max-w-225 px-6 max-[761px]:my-10 max-[761px]:px-[1.1rem]'>
        <PageHeading
          eyebrow='ACCOUNT SETTINGS'
          title='Your account'
          description='A summary of the account currently signed in to Origin.'
        />
        <div className='flex items-center gap-4 rounded-2xl border border-border bg-surface p-[1.4rem]'>
          <div className='grid size-16 shrink-0 place-items-center rounded-full bg-[#dbeade] font-[Manrope,sans-serif] text-[1.15rem] leading-[normal] font-bold text-[#295a49]'>
            {user.firstName.slice(0, 1)}
            {user.lastName.slice(0, 1)}
          </div>
          <div>
            <h2 className='m-0 font-[Manrope,sans-serif] text-[1.06rem] leading-[normal] font-bold'>
              {userName(user)}
            </h2>
            <p className='my-[.15rem] text-[.85rem] text-foreground-muted'>
              {user.email}
            </p>
            <small className='text-[.74rem] text-[#829087]'>
              Sign-in and profile changes are managed through your organization.
            </small>
          </div>
        </div>
        <div className='my-4 flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-[1.4rem] py-5 max-[761px]:items-start max-[761px]:flex-col'>
          <div>
            <h2 className='m-0 font-[Manrope,sans-serif] text-base leading-[normal] font-bold'>
              Sign out everywhere
            </h2>
            <p className='mt-1 mb-0 text-[.8rem] text-foreground-muted'>
              This ends all active Origin sessions for your account.
            </p>
          </div>
          <Button
            variant='danger'
            onClick={() =>
              confirm({
                title: 'Sign out of all sessions?',
                description:
                  'You’ll need to sign in again on every device. This action cannot be undone.',
                label: 'Sign out everywhere',
                danger: true,
                action: () => {
                  setLogoutError('');
                  void logout(true).catch((reason) =>
                    setLogoutError(errorMessage(reason)),
                  );
                },
              })
            }
          >
            Sign out all sessions
          </Button>
        </div>
        {logoutError && <Notice kind='error'>{logoutError}</Notice>}
        <Notice kind='info'>
          Origin uses a secure, server-managed session cookie. Session
          credentials are never displayed or stored by this page.
        </Notice>
      </section>
      {dialog}
    </main>
  );
}
