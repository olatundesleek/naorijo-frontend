'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Brand, Button, Field, Notice } from '@/components/primitives';
import { apiRequest, errorMessage, setCsrfToken, unwrapData } from '@/lib/api';
import {
  normalizeAuthUser,
  normalizeLoginUser,
  type AuthResponse,
  type LoginResponse,
} from '@/lib/auth';

type LoginMembership = { role: string; status?: string };
type LoginPlatformMembership = { role: string; status?: string };
type LoginUser = {
  memberships?: LoginMembership[];
  companyMemberships?: LoginMembership[];
  platformMembership?: LoginPlatformMembership | null;
  platformMember?: LoginPlatformMembership | null;
};

async function loadCurrentUser() {
  const session = unwrapData<
    AuthResponse<LoginUser, LoginMembership, LoginPlatformMembership>
  >(await apiRequest<unknown>('/auth/me'));
  if (session.csrfToken) setCsrfToken(session.csrfToken);
  return normalizeAuthUser(session);
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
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
      const result = unwrapData<
        LoginResponse<LoginUser, LoginMembership, LoginPlatformMembership>
      >(
        await apiRequest<unknown>('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        }),
      );
      if (result.csrfToken) setCsrfToken(result.csrfToken);
      const user = normalizeLoginUser(result) || (await loadCurrentUser());
      const companies = (
        user.companyMemberships ||
        user.memberships ||
        []
      ).filter(
        (membership) => !membership.status || membership.status === 'ACTIVE',
      );
      const platformMembership = user.platformMembership || user.platformMember;
      const platform =
        platformMembership &&
        (!platformMembership.status || platformMembership.status === 'ACTIVE')
          ? platformMembership
          : null;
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
    <main className='min-h-screen bg-[radial-gradient(ellipse_at_50%_20%,#edf3eb_0,#f8faf6_38%,#fbfcf9_75%)]'>
      <header className='flex items-center justify-between px-[clamp(1.25rem,6vw,5rem)] py-6 max-[760px]:px-[1.1rem] max-[760px]:py-[1.2rem]'>
        <Brand />
        <Link
          className='text-[.81rem] font-semibold text-foreground-muted hover:text-brand-hover'
          href='/'
        >
          Back to Origin{' '}
          <span className='text-[#588575]' aria-hidden='true'>
            ↗
          </span>
        </Link>
      </header>
      <section className='mx-auto mt-12 mb-6 w-[calc(100%-2rem)] max-w-md rounded-[1.3rem] border border-border bg-white/90 p-[2.3rem_2.35rem] shadow-[0_24px_80px_rgba(45,70,55,.07)] max-[760px]:mt-8 max-[760px]:p-[1.65rem_1.35rem]'>
        <div className='mb-[1.6rem] grid size-[2.8rem] place-items-center rounded-[.9rem] bg-brand font-[Manrope,sans-serif] text-[2.1rem] leading-none font-extrabold tracking-widest text-brand-mark-foreground'>
          o.
        </div>
        <p className='mt-0 mb-[.65rem] text-[.68rem] leading-[1.4] font-bold tracking-[.14em] text-eyebrow'>
          WELCOME BACK
        </p>
        <h1 className='m-0 font-[Manrope,sans-serif] text-[2rem] leading-[1.16] font-bold tracking-[-.055em] max-[450px]:text-[1.7rem]'>
          Sign in to Origin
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
        <div className='my-[1.5rem_1rem] flex items-center gap-3 text-[.7rem] text-[#8b9690] before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border'>
          <span>Need help with access?</span>
        </div>
        <p className='text-[.73rem] leading-[1.6] text-[#77817b]'>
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
      <footer className='mx-auto my-6 flex items-center justify-center gap-[.65rem] text-[.7rem] text-[#87918a] max-[450px]:text-[.65rem]'>
        <span>Secure sign-in</span>
        <span>·</span>
        <Link className='text-[#60766a]' href='/verify'>
          Verify a product
        </Link>
      </footer>
    </main>
  );
}
