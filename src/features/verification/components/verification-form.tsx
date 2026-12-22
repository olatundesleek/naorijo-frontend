'use client';

import { FormEvent, useEffect, useState } from 'react';
import { errorMessage } from '@/lib/http/errors';
import { getPublicVerification, submitPublicVerification } from '../api';
import type { VerificationResult } from '../types';
import { BrandMark, Button, Field, Loading, Notice } from '@/components/ui';
import PublicHeader from '@/components/marketing/PublicHeader';
import { SectionEyebrow, cn } from '@/components/marketing/ui';
import { FiAlertCircle, FiCheckCircle, FiInfo } from 'react-icons/fi';

function statusPresentation(result: VerificationResult) {
  const status = String(result.status || result.result || '').toLowerCase();
  if (['valid', 'verified', 'authentic', 'genuine'].includes(status))
    return {
      kind: 'success' as const,
      title: 'Verification complete',
      text: 'The service reports this code as valid. Review the details below for the result provided.',
    };
  if (['invalid', 'blocked', 'recalled', 'revoked', 'expired'].includes(status))
    return {
      kind: 'error' as const,
      title: status.charAt(0).toUpperCase() + status.slice(1),
      text: 'This code does not currently have a valid verification status. Contact the product company if you need more information.',
    };
  if (['warning', 'repeated', 'duplicate'].includes(status))
    return {
      kind: 'warning' as const,
      title: 'Please review this result',
      text: 'The code has a warning. This result alone cannot confirm product authenticity.',
    };
  return {
    kind: 'info' as const,
    title: 'Result received',
    text: 'Review the status supplied by the product company. If it is unclear, contact them directly.',
  };
}

const resultClasses = {
  success:
    'border-notice-success-border bg-notice-success-background text-notice-success-text',
  error:
    'border-notice-error-border bg-notice-error-background text-notice-error-text',
  warning:
    'border-notice-warning-border bg-notice-warning-background text-notice-warning-text',
  info: 'border-notice-info-border bg-notice-info-background text-notice-info-text',
} as const;

export function VerificationForm({ publicToken }: { publicToken: string }) {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getPublicVerification(publicToken)
      .then((data) => {
        if (active) setResult(data);
      })
      .catch((reason) => {
        if (active) setError(errorMessage(reason));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [publicToken]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setResult(null);
    setBusy(true);
    const submitted = code;
    setCode('');
    try {
      setResult(
        await submitPublicVerification(publicToken, { code: submitted }),
      );
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setBusy(false);
    }
  }

  const presentation = result ? statusPresentation(result) : null;

  return (
    <main className='relative isolate min-h-screen overflow-hidden bg-background text-foreground'>
      <div
        aria-hidden='true'
        className='bg-tech-grid pointer-events-none absolute inset-0 -z-10 opacity-40'
      />
      <PublicHeader />
      <section className='mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[minmax(20rem,.82fr)_minmax(0,1.18fr)] lg:items-start lg:gap-8 lg:px-8 lg:py-16'>
        <div className='rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-8'>
          <div className='mb-6 flex items-start gap-3'>
            <BrandMark
              className='size-10 shrink-0 rounded-xl'
              iconClassName='size-6'
            />
            <div>
              <SectionEyebrow>Secure product check</SectionEyebrow>
              <h1 className='mt-2 text-2xl leading-tight font-semibold'>
                Verify this item
              </h1>
            </div>
          </div>
          <p className='mb-6 text-sm leading-6 text-foreground-muted'>
            Enter the code printed with your product. It is sent for this check
            only and is not stored in this browser.
          </p>

          {loading && <Loading label='Preparing verification' />}
          {error && (
            <Notice kind='warning'>
              {error} You can still try submitting a code if the page is
              available.
            </Notice>
          )}

          <form onSubmit={submit} className='mt-6 grid gap-4'>
            <Field
              label='Verification code'
              autoComplete='off'
              autoCapitalize='characters'
              spellCheck={false}
              required
              value={code}
              onChange={(event) => setCode(event.target.value)}
              hint='The code is cleared from the field as soon as you submit.'
              className='font-mono uppercase'
            />
            <Button className='w-full' type='submit' disabled={busy || loading}>
              {busy ? 'Checking…' : 'Check code'}
              <FiCheckCircle aria-hidden='true' />
            </Button>
          </form>

          <div className='mt-6 flex items-start gap-2.5 border-t border-border pt-4 text-xs leading-5 text-foreground-muted'>
            <FiInfo
              className='mt-0.5 size-4 shrink-0 text-brand'
              aria-hidden='true'
            />
            <p className='m-0'>
              A result is based on information provided by the product company;
              it is not a substitute for independent quality or safety checks.
            </p>
          </div>
        </div>

        <section
          aria-live='polite'
          aria-labelledby='verification-result-heading'
          className={cn(
            'min-h-64 rounded-2xl border bg-surface p-5 shadow-card transition-colors sm:p-7',
            presentation ? resultClasses[presentation.kind] : 'border-border',
          )}
        >
          {presentation && result ? (
            <>
              <div className='flex items-start gap-3'>
                <span className='mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-surface/70'>
                  {presentation.kind === 'success' ? (
                    <FiCheckCircle aria-hidden='true' className='size-5' />
                  ) : presentation.kind === 'info' ? (
                    <FiInfo aria-hidden='true' className='size-5' />
                  ) : (
                    <FiAlertCircle aria-hidden='true' className='size-5' />
                  )}
                </span>
                <div className='min-w-0'>
                  <p className='m-0 text-xs font-bold uppercase tracking-wider opacity-75'>
                    Verification result
                  </p>
                  <h2
                    id='verification-result-heading'
                    className='mt-1 text-xl font-semibold'
                  >
                    {presentation.title}
                  </h2>
                  <p className='mt-2 text-sm leading-6'>
                    {typeof result.message === 'string'
                      ? result.message
                      : presentation.text}
                  </p>
                </div>
              </div>
              <dl className='mt-6 grid gap-0 border-t border-current/15'>
                {Object.entries(result)
                  .filter(
                    ([key, value]) =>
                      ![
                        'message',
                        'code',
                        'token',
                        'id',
                        'itemId',
                        'publicToken',
                      ].includes(key) &&
                      [
                        'status',
                        'checkedAt',
                        'productName',
                        'batchName',
                        'warning',
                      ].includes(key) &&
                      ['string', 'number', 'boolean'].includes(typeof value),
                  )
                  .map(([key, value]) => (
                    <div
                      className='grid gap-1 border-b border-current/10 py-3 last:border-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4'
                      key={key}
                    >
                      <dt className='text-sm capitalize opacity-75'>
                        {key.replace(/([A-Z])/g, ' $1')}
                      </dt>
                      <dd className='m-0 wrap-break-word text-sm font-semibold'>
                        {String(value)}
                      </dd>
                    </div>
                  ))}
              </dl>
            </>
          ) : (
            <div className='grid min-h-56 content-center justify-items-center text-center'>
              <span className='grid size-12 place-items-center rounded-full bg-brand-soft/35 text-brand'>
                <FiInfo aria-hidden='true' className='size-5' />
              </span>
              <h2
                id='verification-result-heading'
                className='mt-4 text-lg font-semibold'
              >
                Your result will appear here
              </h2>
              <p className='mt-2 max-w-[40ch] text-sm leading-6 text-foreground-muted'>
                Enter the verification code to see the status and any product
                details available for this item.
              </p>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
