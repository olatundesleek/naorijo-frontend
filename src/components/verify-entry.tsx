"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Brand } from "@/components/primitives";

export function VerifyEntry() {
  const [token, setToken] = useState("");
  const router = useRouter();
  function submit(event: FormEvent) {
    event.preventDefault();
    const clean = token.trim();
    if (clean) router.push(`/verify/${encodeURIComponent(clean)}`);
  }
  return (
    <main className='min-h-screen bg-[radial-gradient(ellipse_at_50%_20%,#edf3eb_0,#f8faf6_38%,#fbfcf9_75%)]'>
      <header className='public-header'>
        <Brand />
        <Link className='text-link' href='/'>
          Back to Origin <span aria-hidden='true'>↗</span>
        </Link>
      </header>
      <section className='mx-auto my-16 w-[min(calc(100%-2rem),39rem)] rounded-[1.35rem] border border-[#e4eae4] bg-[rgba(255,255,255,.9)] p-[clamp(1.5rem,5vw,3rem)] shadow-card max-[761px]:my-8'>
        <div className='mb-6 grid size-[3.3rem] place-items-center rounded-2xl bg-[#e9f2e7] text-[1.55rem] text-[#2b644f]'>
          ⌗
        </div>
        <p className='eyebrow'>A QUICK CHECK, A CLEAR ANSWER</p>
        <h1 className='m-0 font-[Manrope,sans-serif] text-[clamp(2rem,5vw,2.8rem)] leading-[1.1] font-bold tracking-[-.06em]'>
          Verify a product
        </h1>
        <p className='text-[.9rem] leading-[1.7] text-[#65736d]'>
          Open the verification link or QR code on your product to check its
          status. The product&quote;s public verification link contains the
          token needed to open the correct page.
        </p>
        <form
          className='my-[1.6rem] flex items-end gap-3 max-[761px]:flex-col max-[761px]:items-stretch'
          onSubmit={submit}
        >
          <label className='field'>
            <span>Product verification token</span>
            <input
              aria-label='Product verification token'
              value={token}
              onChange={(event) => setToken(event.target.value)}
              autoComplete='off'
              required
              placeholder='Enter the token from your product link'
            />
          </label>
          <button
            className='button button-primary max-[761px]:w-full'
            type='submit'
          >
            Continue <span aria-hidden='true'>↗</span>
          </button>
        </form>
        <p className='border-t border-line pt-[1.2rem] text-[.73rem] text-[#849089]'>
          The result reflects the information available to Origin and does not
          replace a company&quote;s quality or safety checks.
        </p>
      </section>
    </main>
  );
}
