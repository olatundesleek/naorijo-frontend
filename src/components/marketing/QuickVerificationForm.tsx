'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { FiArrowRight } from 'react-icons/fi';

export default function QuickVerificationForm() {
  const [code, setCode] = useState('');
  const router = useRouter();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = code.trim();
    if (!token) return;
    router.push(`/verify/${encodeURIComponent(token)}`);
  }

  return (
    <form
      onSubmit={submit}
      className='flex min-w-0 flex-1 flex-wrap gap-2 rounded-xl border border-white/20 bg-white/5 p-2 sm:flex-nowrap'
    >
      <label className='sr-only' htmlFor='quick-verify-code'>
        Product verification code
      </label>
      <input
        id='quick-verify-code'
        value={code}
        onChange={(event) => setCode(event.target.value)}
        autoComplete='off'
        autoCapitalize='characters'
        spellCheck={false}
        required
        placeholder='Enter a product code'
        className='min-h-11 min-w-0 flex-1 rounded-lg border border-white/10 bg-surface/95 px-3 font-mono text-sm text-foreground placeholder:text-foreground-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'
      />
      <button
        type='submit'
        className='inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-[background-color,color,box-shadow] duration-200 hover:bg-brand hover:text-white hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
      >
        Verify code <FiArrowRight aria-hidden='true' />
      </button>
    </form>
  );
}
