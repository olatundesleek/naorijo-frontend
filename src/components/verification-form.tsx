"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest, errorMessage, unwrapData } from "@/lib/api";
import { Brand, Button, Field, Loading, Notice } from "@/components/primitives";

type VerificationResult = Record<string, unknown> & { status?: string; message?: string; result?: string };

function statusPresentation(result: VerificationResult) {
  const status = String(result.status || result.result || "").toLowerCase();
  if (["valid", "verified", "authentic", "genuine"].includes(status)) return { kind: "success" as const, title: "Verification complete", text: "The service reports this code as valid. Review the details below for the result provided." };
  if (["invalid", "blocked", "recalled", "revoked", "expired"].includes(status)) return { kind: "error" as const, title: status.charAt(0).toUpperCase() + status.slice(1), text: "This code does not currently have a valid verification status. Contact the product company if you need more information." };
  if (["warning", "repeated", "duplicate"].includes(status)) return { kind: "warning" as const, title: "Please review this result", text: "The code has a warning. This result alone cannot confirm product authenticity." };
  return { kind: "info" as const, title: "Result received", text: "Review the status supplied by the product company. If it is unclear, contact them directly." };
}

const resultClasses = {
  success: 'border-[#c9e6d2] bg-[#eff8f0] text-[#245838]',
  error: 'border-[#f0d1cf] bg-[#fff3f1] text-[#813c38]',
  warning: 'border-[#ead9a8] bg-[#fff9e9] text-[#765920]',
  info: 'border-[#d8e6e2] bg-[#f1f7f5] text-[#2b5149]',
} as const;

export function VerificationForm({ publicToken }: { publicToken: string }) {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest<unknown>(`/verify/${encodeURIComponent(publicToken)}`)
      .then((response) => { if (active) { const data = unwrapData<VerificationResult>(response); setResult(data); } })
      .catch((reason) => { if (active) setError(errorMessage(reason)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [publicToken]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setResult(null);
    setBusy(true);
    const submitted = code;
    setCode("");
    try {
      const response = await apiRequest<unknown>(`/verify/${encodeURIComponent(publicToken)}`, {
        method: "POST",
        body: JSON.stringify({ code: submitted }),
      });
      setResult(unwrapData<VerificationResult>(response));
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className='min-h-screen bg-[radial-gradient(ellipse_at_50%_20%,#edf3eb_0%,#f8faf6_38%,#fbfcf9_75%)]'>
      <header className='public-header'>
        <Brand />
        <Link className='text-link' href='/'>
          Back to Origin <span aria-hidden='true'>↗</span>
        </Link>
      </header>
      <section className='mx-auto my-16 w-[min(100%-2rem,39rem)] rounded-[1.35rem] border border-[#e4eae4] bg-white/90 p-[clamp(1.5rem,5vw,3rem)] shadow-card max-[761px]:my-8'>
        <div className='mb-6 grid size-[3.3rem] place-items-center rounded-2xl bg-[#e9f2e7] text-[1.55rem] text-[#2b644f]'>
          ⌗
        </div>
        <p className='eyebrow'>A QUICK CHECK, A CLEAR ANSWER</p>
        <h1 className='m-0 font-[Manrope,sans-serif] text-[clamp(2rem,5vw,2.8rem)] leading-[1.1] font-bold tracking-[-.06em]'>
          Verify a product
        </h1>
        <p className='text-[.9rem] leading-[1.7] text-[#65736d]'>
          Enter the code printed with your product. It is sent securely for this
          check only and is not stored in this browser.
        </p>
        {loading ? (
          <Loading label='Preparing verification' />
        ) : (
          error && (
            <Notice kind='warning'>
              {error} You can still try submitting a code if the page is
              available.
            </Notice>
          )
        )}
        {result &&
          (() => {
            const presentation = statusPresentation(result);
            return (
              <div
                className={`my-[1.4rem] flex gap-[.9rem] rounded-[.9rem] border border-solid p-[1.2rem] max-[451px]:p-[.9rem] ${resultClasses[presentation.kind]}`}
              >
                <span className='grid size-8 shrink-0 place-items-center rounded-full bg-white/70 font-extrabold'>
                  {presentation.kind === 'success' ? '✓' : '!'}
                </span>
                <div>
                  <p className='eyebrow mb-0! text-current! opacity-75'>
                    VERIFICATION RESULT
                  </p>
                  <h2 className='my-[.2rem] font-[Manrope,sans-serif] text-[1.12rem] leading-[normal] font-bold'>
                    {presentation.title}
                  </h2>
                  <p className='my-[.35rem] text-[.82rem] leading-[1.6]'>
                    {typeof result.message === 'string'
                      ? result.message
                      : presentation.text}
                  </p>
                  <dl className='mt-[.8rem] mb-0'>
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
                          ['string', 'number', 'boolean'].includes(
                            typeof value,
                          ),
                      )
                      .map(([key, value]) => (
                        <div
                          className='flex gap-[.65rem] text-[.76rem]'
                          key={key}
                        >
                          <dt className='capitalize opacity-[.72]'>
                            {key.replace(/([A-Z])/g, ' $1')}
                          </dt>
                          <dd className='m-0 font-bold'>{String(value)}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              </div>
            );
          })()}
        <form
          onSubmit={submit}
          className='my-[1.6rem] flex items-end gap-3 max-[761px]:flex-col max-[761px]:items-stretch'
        >
          <Field
            className='flex-1'
            label='Verification code'
            autoComplete='off'
            autoCapitalize='characters'
            spellCheck={false}
            required
            value={code}
            onChange={(event) => setCode(event.target.value)}
            hint='The code is cleared from the field as soon as you submit.'
          />
          <Button
            className='max-[761px]:w-full'
            type='submit'
            disabled={busy || loading}
          >
            {busy ? 'Checking…' : 'Check code'}{' '}
            <span aria-hidden='true'>↗</span>
          </Button>
        </form>
        <p className='border-t border-border pt-[1.2rem] text-[.73rem] text-[#849089]'>
          A result is based on information provided by the product company. It
          is not a substitute for independent quality or safety checks.
        </p>
      </section>
    </main>
  );
}
