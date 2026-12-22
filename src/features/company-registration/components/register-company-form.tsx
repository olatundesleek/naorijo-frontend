'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { BrandMark, Button, Field, Notice } from '@/components/ui';
import PublicHeader from '@/components/marketing/PublicHeader';
import { ApiError, errorMessage } from '@/lib/http/errors';
import { companyRegistrationPayload, registerCompany } from '../api';

export function RegisterCompanyForm() {
  const [companyName, setCompanyName] = useState('');
  const [error, setError] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setFieldError('');
    setSuccess(false);
    setBusy(true);
    try {
      await registerCompany(companyRegistrationPayload(companyName));
      setSuccess(true);
      setCompanyName('');
    } catch (reason) {
      setError(errorMessage(reason));
      if (reason instanceof ApiError) {
        const value = reason.fieldErrors?.companyName;
        if (value)
          setFieldError(Array.isArray(value) ? value.join(', ') : value);
      }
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
          FOR PRODUCT COMPANIES
        </p>
        <h1 className='m-0 font-[Manrope,sans-serif] text-[2rem] leading-[1.16] font-bold tracking-[-.055em] max-[450px]:text-[1.7rem]'>
          Register your company
        </h1>
        <p className='mt-[.65rem] mb-[1.4rem] text-[.87rem] leading-[1.65] text-foreground-muted'>
          Start a company workspace on Naorijo. This form registers a company
          only; it does not create a user account.
        </p>
        {error && <Notice kind='error'>{error}</Notice>}
        {success && (
          <Notice kind='success'>
            Company registration received. No user account was created. Contact
            your platform administrator for help with next steps.
          </Notice>
        )}
        <form className='flex flex-col gap-4' onSubmit={submit}>
          <Field
            label='Company name'
            autoComplete='organization'
            required
            minLength={2}
            maxLength={160}
            value={companyName}
            onChange={(event) => setCompanyName(event.target.value)}
            error={fieldError}
          />
          <Button
            className='mt-[.2rem] w-full'
            type='submit'
            disabled={busy || !companyName.trim()}
          >
            {busy ? 'Submitting…' : 'Register company'}{' '}
            <span aria-hidden='true'>↗</span>
          </Button>
        </form>
        <p className='text-sm leading-6 text-foreground-muted'>
          Registering a company does not sign you in or create a personal
          account.
        </p>
        <div className='my-6 flex items-center gap-3 text-xs text-foreground-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border'>
          <span>Already have access?</span>
        </div>
        <Link
          className='mt-1 mr-[.8rem] inline-block text-[.75rem] font-bold text-brand'
          href='/login'
        >
          Sign in to Naorijo
        </Link>
      </section>
      <footer className='mx-auto my-6 flex items-center justify-center gap-2 text-xs text-foreground-muted'>
        <span>Product verification for companies and customers</span>
      </footer>
    </main>
  );
}
