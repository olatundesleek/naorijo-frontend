"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Brand, Button, Field, Notice } from "@/components/primitives";
import { ApiError, apiRequest, errorMessage } from "@/lib/api";
import { companyRegistrationPayload } from "@/lib/company-registration";

export default function RegisterCompanyPage() {
  const [companyName, setCompanyName] = useState("");
  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setFieldError("");
    setSuccess(false);
    setBusy(true);
    try {
      await apiRequest("/auth/register-company", {
        method: "POST",
        body: JSON.stringify(companyRegistrationPayload(companyName)),
      });
      setSuccess(true);
      setCompanyName("");
    } catch (reason) {
      setError(errorMessage(reason));
      if (reason instanceof ApiError) {
        const value = reason.fieldErrors?.companyName;
        if (value) setFieldError(Array.isArray(value) ? value.join(", ") : value);
      }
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
          FOR PRODUCT COMPANIES
        </p>
        <h1 className='m-0 font-[Manrope,sans-serif] text-[2rem] leading-[1.16] font-bold tracking-[-.055em] max-[450px]:text-[1.7rem]'>
          Register your company
        </h1>
        <p className='mt-[.65rem] mb-[1.4rem] text-[.87rem] leading-[1.65] text-foreground-muted'>
          Start a company workspace on Origin. This form registers a company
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
        <p className='text-[.73rem] leading-[1.6] text-[#77817b]'>
          Registering a company does not sign you in or create a personal
          account.
        </p>
        <div className='my-[1.5rem_1rem] flex items-center gap-3 text-[.7rem] text-[#8b9690] before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border'>
          <span>Already have access?</span>
        </div>
        <Link
          className='mt-1 mr-[.8rem] inline-block text-[.75rem] font-bold text-brand'
          href='/login'
        >
          Sign in to Origin
        </Link>
      </section>
      <footer className='mx-auto my-6 flex items-center justify-center gap-[.65rem] text-[.7rem] text-[#87918a] max-[450px]:text-[.65rem]'>
        <span>Product verification for companies and customers</span>
      </footer>
    </main>
  );
}
