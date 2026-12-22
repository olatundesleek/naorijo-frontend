'use client';

import { useEffect, useState } from 'react';
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheckCircle,
  FiPause,
  FiPlay,
  FiXCircle,
} from 'react-icons/fi';
import { cn, PillToggle } from './ui';

const MODES = [
  { id: 'consumer', label: 'For Consumers' },
  { id: 'business', label: 'For Businesses' },
] as const;

const SAMPLES = [
  {
    code: 'NJ-884K-29LP',
    label: 'Valid',
    status: 'valid',
    product: 'Naorijo Heritage Shea Butter',
    origin: 'Oyo State, Nigeria',
    timestamp: '21 Dec 2026, 10:42 WAT',
  },
  {
    code: 'NJ-402D-881A',
    label: 'Duplicate',
    status: 'duplicate',
    product: 'Naorijo Heritage Shea Butter',
    origin: 'Oyo State, Nigeria',
    timestamp: 'Previously checked · 10:38 WAT',
  },
  {
    code: 'NJ-0000-FAKE',
    label: 'Invalid',
    status: 'invalid',
    product: 'Unknown product',
    origin: 'No verified batch record',
    timestamp: '21 Dec 2026, 10:43 WAT',
  },
] as const;

const PINGS = [
  { message: 'Item #4092 verified', location: 'Lagos', warning: false },
  { message: 'Item #1184 verified', location: 'Abuja', warning: false },
  { message: 'Item #8831 verified', location: 'London', warning: false },
  { message: 'Item #7730 verified', location: 'Nairobi', warning: false },
  {
    message: 'Duplicate attempt flagged',
    location: 'Alert triggered',
    warning: true,
  },
] as const;

type Mode = (typeof MODES)[number]['id'];
type Phase = 'typing' | 'checking' | 'result';

export default function VerificationJourney() {
  const [mode, setMode] = useState<Mode>('consumer');
  const [sampleIndex, setSampleIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('result');
  const [typed, setTyped] = useState(SAMPLES[0].code.length);
  const [running, setRunning] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(2);
  const [pingCount, setPingCount] = useState<number>(PINGS.length);
  const [scanCount, setScanCount] = useState<number>(PINGS.length);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    setReducedMotion(prefersReducedMotion);
    if (!prefersReducedMotion) {
      setPhase('typing');
      setTyped(0);
      setPipelineStep(0);
      setPingCount(0);
      setScanCount(0);
      setRunning(true);
    }
  }, []);

  useEffect(() => {
    if (!running || reducedMotion) return;

    if (mode === 'consumer') {
      if (phase === 'typing') {
        const code = SAMPLES[sampleIndex].code;
        const timer = setTimeout(
          () => {
            if (typed < code.length) setTyped((count) => count + 1);
            else setPhase('checking');
          },
          typed < code.length ? 75 : 320,
        );
        return () => clearTimeout(timer);
      }

      if (phase === 'result') {
        const timer = setTimeout(() => {
          setSampleIndex((index) => (index + 1) % SAMPLES.length);
          setTyped(0);
          setPhase('typing');
        }, 2400);
        return () => clearTimeout(timer);
      }

      return;
    }

    if (pipelineStep < 2) {
      const timer = setTimeout(() => setPipelineStep((step) => step + 1), 900);
      return () => clearTimeout(timer);
    }

    if (pingCount < PINGS.length) {
      const timer = setTimeout(() => {
        setPingCount((count) => count + 1);
        setScanCount((count) => count + 1);
      }, 1000);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setPipelineStep(0);
      setPingCount(0);
    }, 3000);
    return () => clearTimeout(timer);
  }, [
    mode,
    phase,
    pingCount,
    pipelineStep,
    reducedMotion,
    running,
    sampleIndex,
    typed,
  ]);

  useEffect(() => {
    if (mode !== 'consumer' || phase !== 'checking') return;

    const timer = setTimeout(() => {
      setPhase('result');
    }, 1200);
    return () => clearTimeout(timer);
  }, [mode, phase]);

  const sample = SAMPLES[sampleIndex];
  const resultTone =
    sample.status === 'valid'
      ? 'success'
      : sample.status === 'duplicate'
        ? 'warning'
        : 'error';

  function chooseMode(nextMode: string) {
    if (nextMode !== 'consumer' && nextMode !== 'business') return;
    setMode(nextMode);

    if (nextMode === 'consumer') {
      setSampleIndex(0);
      setTyped(reducedMotion || !running ? SAMPLES[0].code.length : 0);
      setPhase(reducedMotion || !running ? 'result' : 'typing');
    } else {
      const showCompletedFeed = reducedMotion || !running;
      setPipelineStep(showCompletedFeed ? 2 : 0);
      setPingCount(showCompletedFeed ? PINGS.length : 0);
      if (showCompletedFeed) {
        setScanCount((count) => Math.max(count, PINGS.length));
      }
    }
  }

  function chooseSample(index: number) {
    const selected = SAMPLES[index];
    setSampleIndex(index);
    setTyped(selected.code.length);
    setPhase('result');
  }

  function togglePlayback() {
    if (reducedMotion) return;
    const nextRunning = !running;
    setRunning(nextRunning);

    if (nextRunning && mode === 'consumer' && phase === 'result') {
      setTyped(0);
      setPhase('typing');
    }
  }

  return (
    <figure className='w-full min-w-0'>
      <div className='relative isolate grid min-w-0 gap-5 overflow-hidden rounded-2xl border border-white/10 bg-(--green-dark) p-4 text-white shadow-card sm:gap-6 sm:p-6'>
        <div
          aria-hidden='true'
          className={cn(
            'pointer-events-none absolute inset-x-0 top-0 h-1 bg-brand transition-all duration-1000 ease-out',
            mode === 'consumer' && phase === 'checking'
              ? 'w-full opacity-100'
              : 'w-0 opacity-0',
          )}
        />
        <header className='flex min-w-0 flex-wrap items-center justify-between gap-3'>
          <div className='grid gap-1'>
            <p className='text-xs font-semibold uppercase tracking-wider text-white/60'>
              Product trust, made tangible
            </p>
            <h2 className='text-lg font-semibold text-white sm:text-xl'>
              {mode === 'consumer' ? 'Verify an Item' : 'Issue & Track'}
            </h2>
          </div>
          <PillToggle
            options={[...MODES]}
            value={mode}
            onChange={chooseMode}
            className='border-white/20 bg-white/10'
          />
        </header>

        {mode === 'consumer' ? (
          <section className='grid min-w-0 gap-4 sm:grid-cols-[minmax(0,1.05fr)_minmax(16rem,.95fr)] sm:items-stretch'>
            <div className='grid content-start gap-4 rounded-xl border border-white/15 bg-white/4 p-4 sm:p-5'>
              <div className='flex items-center justify-between gap-3'>
                <span className='text-sm font-semibold text-white/85'>
                  Sample verification codes
                </span>
                <span className='text-xs text-white/55'>Select to test</span>
              </div>
              <div className='flex flex-wrap gap-2'>
                {SAMPLES.map((item, index) => (
                  <button
                    key={item.code}
                    type='button'
                    onClick={() => chooseSample(index)}
                    aria-pressed={sampleIndex === index}
                    className={cn(
                      'inline-flex min-w-0 cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                      sampleIndex === index
                        ? 'border-accent bg-white/12 opacity-100'
                        : 'border-white/15 opacity-75 hover:opacity-100',
                    )}
                  >
                    <span
                      className={cn(
                        'size-2 shrink-0 rounded-full',
                        item.status === 'valid'
                          ? 'bg-notice-success-text'
                          : item.status === 'duplicate'
                            ? 'bg-notice-warning-text'
                            : 'bg-notice-error-text',
                      )}
                    />
                    <span className='text-xs font-semibold text-white/85'>
                      {item.label}:
                    </span>
                    <span className='font-mono text-xs text-white'>
                      {item.code}
                    </span>
                  </button>
                ))}
              </div>

              <div className='grid gap-2'>
                <label
                  htmlFor='verification-code'
                  className='text-sm font-semibold text-white/85'
                >
                  Enter a product code
                </label>
                <div className='flex min-w-0 items-center gap-2 rounded-lg bg-surface p-2 text-foreground'>
                  <input
                    id='verification-code'
                    readOnly
                    value={sample.code.slice(0, typed)}
                    placeholder='NJ-XXXX-XXXX'
                    className='min-w-0 flex-1 bg-transparent px-2 py-1.5 font-mono text-sm outline-none'
                    aria-label='Sample verification code'
                  />
                  <span
                    className={cn(
                      'shrink-0 rounded-md px-3 py-2 text-xs font-bold text-white transition-all duration-500',
                      phase === 'checking' ? 'bg-(--green-dark)' : 'bg-brand',
                    )}
                  >
                    {phase === 'checking' ? 'Checking' : 'Verify'}
                  </span>
                </div>
              </div>
            </div>

            <div
              aria-live='polite'
              className={cn(
                'grid content-start gap-4 rounded-xl border p-4 transition-all duration-500 sm:p-5',
                phase === 'result' && resultTone === 'success'
                  ? 'scale-100 border-notice-success-border bg-notice-success-background text-notice-success-text'
                  : phase === 'result' && resultTone === 'warning'
                    ? 'scale-100 border-notice-warning-border bg-notice-warning-background text-notice-warning-text'
                    : phase === 'result'
                      ? 'scale-100 border-notice-error-border bg-notice-error-background text-notice-error-text'
                      : 'scale-[.98] border-border bg-surface text-foreground opacity-85',
              )}
            >
              <div className='flex items-center gap-2'>
                {phase === 'result' && sample.status === 'valid' ? (
                  <FiCheckCircle
                    className='size-5 shrink-0'
                    aria-hidden='true'
                  />
                ) : phase === 'result' && sample.status === 'invalid' ? (
                  <FiXCircle className='size-5 shrink-0' aria-hidden='true' />
                ) : (
                  <FiAlertCircle
                    className='size-5 shrink-0'
                    aria-hidden='true'
                  />
                )}
                <h3 className='font-semibold'>
                  {phase === 'checking'
                    ? 'Checking product record'
                    : phase === 'typing'
                      ? 'Ready to verify'
                      : sample.status === 'valid'
                        ? 'Authenticity confirmed'
                        : sample.status === 'duplicate'
                          ? 'Duplicate verification attempt'
                          : 'Could not verify this item'}
                </h3>
              </div>

              <div
                className={cn(
                  'grid gap-3 transition-all duration-500',
                  phase === 'result'
                    ? 'translate-y-0 scale-100 opacity-100'
                    : 'translate-y-2 scale-[.98] opacity-40',
                )}
              >
                <Detail label='Product Name' value={sample.product} />
                <Detail label='Batch Origin' value={sample.origin} />
                <Detail
                  label='Verification Timestamp'
                  value={sample.timestamp}
                />
              </div>
            </div>
          </section>
        ) : (
          <section className='grid min-w-0 gap-4'>
            <div className='grid min-w-0 gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center'>
              <PipelineStage
                number='01'
                title='Product Definition'
                detail='Identity & trusted data'
                complete={pipelineStep >= 0}
                active={pipelineStep === 0}
              />
              <FiArrowRight
                aria-hidden='true'
                className='mx-auto rotate-90 text-accent/70 sm:rotate-0'
              />
              <PipelineStage
                number='02'
                title='Batch Minting'
                detail='10,000 units'
                complete={pipelineStep >= 1}
                active={pipelineStep === 1}
              />
              <FiArrowRight
                aria-hidden='true'
                className='mx-auto rotate-90 text-accent/70 sm:rotate-0'
              />
              <PipelineStage
                number='03'
                title='Live Item Telemetry'
                detail='Every item, accountable'
                complete={pipelineStep >= 2}
                active={pipelineStep === 2}
              />
            </div>

            <div className='grid min-w-0 gap-2 rounded-xl border border-white/15 bg-white/4 p-4 sm:p-5'>
              <div className='flex items-center justify-between gap-3'>
                <div>
                  <h3 className='text-sm font-semibold text-white'>
                    Active Batch Telemetry
                  </h3>
                  <p className='mt-0.5 text-xs text-white/55'>
                    Live verification pings
                  </p>
                </div>
                <span
                  aria-live='polite'
                  className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-white/75'
                >
                  <span className='size-1.5 rounded-full bg-accent' />
                  {scanCount.toLocaleString()} scans
                </span>
                <span className='sr-only'>
                  <span
                    className={cn(
                      'size-2 rounded-full bg-accent transition-opacity duration-500',
                      running ? 'animate-pulse opacity-100' : 'opacity-40',
                    )}
                  />
                  {running ? 'Streaming' : 'Paused'}
                </span>
              </div>
              <ul className='grid gap-2' aria-live='polite'>
                {PINGS.map((ping, index) => {
                  const visible = index < pingCount;
                  return (
                    <li
                      key={ping.message}
                      aria-hidden={!visible}
                      className={cn(
                        'flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/3 px-3 py-2 transition-all duration-500',
                        visible
                          ? 'translate-y-0 scale-100 opacity-100'
                          : 'translate-y-2 scale-[.98] opacity-0',
                      )}
                    >
                      <span className='flex min-w-0 items-center gap-2 text-sm text-white/90'>
                        {ping.warning ? (
                          <FiAlertCircle
                            className='size-4 shrink-0 text-accent'
                            aria-hidden='true'
                          />
                        ) : (
                          <FiCheckCircle
                            className='size-4 shrink-0 text-accent'
                            aria-hidden='true'
                          />
                        )}
                        <span className='min-w-0'>{ping.message}</span>
                      </span>
                      <span
                        className={cn(
                          'shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold',
                          ping.warning
                            ? 'bg-notice-warning-background text-notice-warning-text'
                            : 'bg-brand-soft text-brand-soft-foreground',
                        )}
                      >
                        {ping.location}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        <footer className='flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-sm text-white/65'>
          <span>
            {mode === 'consumer'
              ? 'Sample records for product verification'
              : 'A living record for every issued item'}
          </span>
          <button
            type='button'
            onClick={togglePlayback}
            disabled={reducedMotion}
            aria-pressed={running}
            aria-label={running ? 'Pause animation' : 'Play animation'}
            title={
              reducedMotion
                ? 'Animation disabled by reduced-motion preference'
                : undefined
            }
            className='inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50'
          >
            {running ? (
              <FiPause aria-hidden='true' />
            ) : (
              <FiPlay aria-hidden='true' />
            )}
            {reducedMotion ? 'Motion reduced' : running ? 'Pause' : 'Play'}
          </button>
        </footer>
      </div>
    </figure>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className='grid gap-0.5'>
      <span className='text-xs font-semibold uppercase tracking-wider opacity-65'>
        {label}
      </span>
      <span className='wrap-break-word text-sm font-medium'>{value}</span>
    </div>
  );
}

function PipelineStage({
  number,
  title,
  detail,
  complete,
  active,
}: {
  number: string;
  title: string;
  detail: string;
  complete: boolean;
  active: boolean;
}) {
  return (
    <div
      className={cn(
        'grid min-w-0 gap-2 rounded-xl border p-4 transition-all duration-500',
        complete
          ? 'translate-y-0 scale-100 border-accent/60 bg-white/8 opacity-100'
          : 'translate-y-1 scale-[.98] border-white/15 bg-white/3 opacity-55',
        active && 'shadow-[0_0_0_1px_rgba(215,237,159,.16)]',
      )}
    >
      <span className='text-xs font-semibold tracking-wider text-accent'>
        STEP {number}
      </span>
      <span className='font-semibold text-white'>{title}</span>
      <span className='text-sm text-white/60'>{detail}</span>
    </div>
  );
}
