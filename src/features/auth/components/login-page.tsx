'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BrandMark, Button, Field, Notice } from '@/components/ui';
import { errorMessage } from '@/lib/http/errors';
import { useLoginMutation } from '@/features/auth/queries';
import PublicHeader from '@/components/marketing/PublicHeader';
import {
  getActiveCompanyMemberships,
  getActivePlatformMembership,
} from '@/features/auth/normalize';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const loginMutation = useLoginMutation();
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    setExpired(
      new URLSearchParams(window.location.search).get('expired') === '1',
    );
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const user = await loginMutation.mutateAsync({ email, password });
      const companies = getActiveCompanyMemberships(user);
      const platform = getActivePlatformMembership(user);
      if (platform && companies.length) router.replace('/choose-workspace');
      else if (platform) router.replace('/platform');
      else if (companies.length) router.replace('/workspace');
      else
        setError(
          'This account doesn’t have an active workspace yet. Contact your organization’s administrator.',
        );
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className='min-h-screen bg-background'>
      <PublicHeader />
      <section className='mx-auto my-12 w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border bg-surface p-6 shadow-card sm:my-16 sm:p-9'>
        <BrandMark className='mb-6 size-11 rounded-xl' iconClassName='size-7' />
        <p className='mt-0 mb-[.65rem] text-[.68rem] leading-[1.4] font-bold tracking-[.14em] text-eyebrow'>
          WELCOME BACK
        </p>
        <h1 className='m-0 font-[Manrope,sans-serif] text-[2rem] leading-[1.16] font-bold tracking-[-.055em] max-[450px]:text-[1.7rem]'>
          Sign in to Naorijo
        </h1>
        <p className='mt-[.65rem] mb-[1.4rem] text-[.87rem] leading-[1.65] text-foreground-muted'>
          Your products, your team, and the details that build trust.
        </p>
        {expired && (
          <Notice kind='warning'>
            Your session ended. Sign in again to continue.
          </Notice>
        )}
        {error && <Notice kind='error'>{error}</Notice>}
        <form onSubmit={submit} className='flex flex-col gap-4'>
          <Field
            label='Email address'
            type='email'
            autoComplete='email'
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Field
            label='Password'
            type='password'
            autoComplete='current-password'
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <div className='mt-[-0.35rem] flex justify-end text-[.76rem]'>
            <a className='font-bold text-brand' href='/forgot-password'>
              Forgot password?
            </a>
          </div>
          <Button className='w-full mt-[.2rem]' type='submit' disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'} <span aria-hidden='true'>↗</span>
          </Button>
        </form>
        <div className='my-6 flex items-center gap-3 text-xs text-foreground-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border'>
          <span>Need help with access?</span>
        </div>
        <p className='text-sm leading-6 text-foreground-muted'>
          Public user registration is not available. Ask your company
          administrator for an invitation or register a company below.
        </p>
        <Link
          className='mt-1 mr-[.8rem] inline-block text-[.75rem] font-bold text-brand'
          href='/register-company'
        >
          Register a company without creating a user account
        </Link>
        <a
          className='mt-1 mr-[.8rem] inline-block text-[.75rem] font-bold text-brand'
          href='/resend-verification'
        >
          Resend email verification
        </a>
      </section>
      <footer className='mx-auto my-6 flex items-center justify-center gap-2 text-xs text-foreground-muted'>
        <span>Secure sign-in</span>
        <span>·</span>
        <Link className='text-brand hover:underline' href='/verify'>
          Verify a product
        </Link>
      </footer>
    </main>
  );
}
