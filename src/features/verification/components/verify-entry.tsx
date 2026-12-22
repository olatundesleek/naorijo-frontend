'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiArrowRight, FiInfo, FiLock } from 'react-icons/fi';
import { BrandMark, Button, Field } from '@/components/ui';
import PublicHeader from '@/components/marketing/PublicHeader';
import { SectionEyebrow, TrustSeal } from '@/components/marketing/ui';

export function VerifyEntry() {
  const [token, setToken] = useState('');
  const router = useRouter();
  function submit(event: FormEvent) {
    event.preventDefault();
    const clean = token.trim();
    if (clean) router.push(`/verify/${encodeURIComponent(clean)}`);
  }
  return (
    <main className='relative isolate min-h-screen overflow-hidden bg-background text-foreground'>
      <div
        aria-hidden='true'
        className='bg-tech-grid pointer-events-none absolute inset-0 -z-10 opacity-40'
      />
      <PublicHeader />
      <section className='mx-auto grid w-full max-w-6xl gap-9 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,.9fr)_minmax(24rem,1.1fr)] lg:items-center lg:gap-16 lg:px-8 lg:py-20'>
        <div className='grid content-start gap-5'>
          <SectionEyebrow>Product verification</SectionEyebrow>
          <h1 className='max-w-[14ch] text-balance text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl'>
            Check the identity behind your product.
          </h1>
          <p className='max-w-[48ch] text-base leading-7 text-foreground-muted'>
            Enter the verification token from your product link. We&rsquo;ll
            check the record provided by its company and show you the result.
          </p>
          <div className='mt-2 grid gap-4 border-t border-border pt-5 sm:grid-cols-2'>
            <div className='flex items-start gap-3'>
              <span className='grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft/40 text-brand'>
                <FiLock aria-hidden='true' />
              </span>
              <p className='m-0 text-sm leading-6 text-foreground-muted'>
                Your entered token is used to open its verification record.
              </p>
            </div>
            <div className='flex items-start gap-3'>
              <span className='grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft/40 text-brand'>
                <TrustSeal variant='verified' className='size-6' />
              </span>
              <p className='m-0 text-sm leading-6 text-foreground-muted'>
                Results reflect available information, not a guarantee of
                product safety.
              </p>
            </div>
          </div>
        </div>

        <div className='rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-8'>
          <div className='mb-6 flex items-start gap-3'>
            <BrandMark
              className='size-10 shrink-0 rounded-xl'
              iconClassName='size-6'
            />
            <div>
              <p className='m-0 text-xs font-semibold uppercase tracking-wider text-eyebrow'>
                Start a check
              </p>
              <h2 className='mt-1 text-xl font-semibold'>Enter your token</h2>
            </div>
          </div>

          <form className='grid gap-5' onSubmit={submit}>
            <Field
              label='Product verification token'
              value={token}
              onChange={(event) => setToken(event.target.value)}
              autoComplete='off'
              autoCapitalize='none'
              spellCheck={false}
              required
              placeholder='Paste the token from your product link'
              className='font-mono'
            />
            <Button className='w-full' type='submit' disabled={!token.trim()}>
              Check product <FiArrowRight aria-hidden='true' />
            </Button>
          </form>

          <div className='mt-6 flex items-start gap-2.5 border-t border-border pt-4 text-sm leading-6 text-foreground-muted'>
            <FiInfo
              className='mt-1 size-4 shrink-0 text-brand'
              aria-hidden='true'
            />
            <p className='m-0'>
              A verification result is based on records supplied by the product
              company. It does not replace independent quality or safety checks.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
