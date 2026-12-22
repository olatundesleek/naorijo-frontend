import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';
import { FiArrowRight, FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import MarketingHeader from '@/components/marketing/MarketingHeader';
import HeroShieldStage from '@/components/marketing/HeroShieldStage';
import QuickVerificationForm from '@/components/marketing/QuickVerificationForm';
import VerificationJourney from '@/components/marketing/VerificationJourney';
import IndustrySwitcher from '@/components/marketing/IndustrySwitcher';
import {
  ButtonLink,
  Logo,
  MarketingContainer,
  SectionEyebrow,
} from '@/components/marketing/ui';

export const metadata: Metadata = {
  title: 'Product verification for every physical product',
  description:
    'Naorijo helps brands issue unique product identities and gives customers a clear way to verify what they buy.',
  openGraph: {
    title: 'Product verification for every physical product',
    description:
      'Issue unique item identities and let customers verify products in seconds.',
    type: 'website',
  },
};

const steps = [
  {
    number: '01',
    title: 'Product',
    hierarchy: '1 Product',
    text: 'Define the product identity, trusted details, and the rules your team needs to follow.',
  },
  {
    number: '02',
    title: 'Batch',
    hierarchy: 'N Batches',
    text: 'Group production, set batch-level policy, and issue a unique identity to every unit.',
  },
  {
    number: '03',
    title: 'Item',
    hierarchy: '10,000+ Items',
    text: 'Track individual verification activity and give customers a clear answer in seconds.',
  },
];

const securityPrinciples = [
  ['Clear outcomes', 'Results describe what the platform could confirm.'],
  ['Scoped team access', 'Roles help keep company work in the right hands.'],
  [
    'Traceable activity',
    'Verification events add context to each item identity.',
  ],
];

export default function HomePage() {
  return (
    <div className='min-h-screen bg-background text-foreground'>
      <MarketingHeader />

      <main>
        <section className='relative isolate overflow-hidden border-b border-border bg-background py-12 sm:py-16 lg:py-20'>
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 z-0 overflow-hidden'
          >
            <div className='bg-tech-grid absolute inset-0 opacity-65' />
            <div
              className='absolute inset-0'
              style={{
                backgroundImage:
                  'radial-gradient(ellipse at 77% 43%, color-mix(in srgb, var(--mint) 28%, transparent) 0%, transparent 58%)',
              }}
            />
          </div>
          <MarketingContainer className='relative z-10 opacity-100 mask-none'>
            <div className='grid items-center gap-8 lg:grid-cols-12 lg:gap-12'>
              <div className='min-w-0 text-left lg:col-span-6'>
                <SectionEyebrow>Universal Product Provenance</SectionEyebrow>
                <h1 className='mt-6 max-w-[15ch] text-balance text-4xl leading-[1.08] font-semibold tracking-tight text-foreground sm:text-6xl'>
                  Proof of authenticity for every physical product.
                </h1>
                <p className='mt-5 max-w-[56ch] text-base leading-7 text-foreground-muted sm:text-lg'>
                  Brands issue unique identities for every item. Customers
                  verify them in seconds, across any industry and without
                  proprietary hardware.
                </p>
                <div className='mt-7 flex flex-wrap gap-3'>
                  <ButtonLink href='/register-company' className='px-5 py-3'>
                    Start issuing codes <FiArrowRight aria-hidden='true' />
                  </ButtonLink>
                  <ButtonLink
                    href='/verify'
                    variant='outline'
                    className='px-5 py-3'
                  >
                    Verify a code <FiArrowUpRight aria-hidden='true' />
                  </ButtonLink>
                </div>
                <ul className='mt-8 grid gap-2.5 text-sm text-foreground-muted sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3'>
                  {[
                    'No proprietary hardware',
                    'Instant consumer checks',
                    'Item-level batch tracking',
                  ].map((point) => (
                    <li key={point} className='flex items-center gap-2'>
                      <FiCheckCircle
                        aria-hidden='true'
                        className='size-4 shrink-0 text-brand'
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className='min-w-0 lg:col-span-6'>
                <HeroShieldStage />
              </div>
            </div>
          </MarketingContainer>
        </section>

        <section className='border-b border-border bg-surface py-12 sm:py-16'>
          <MarketingContainer className='max-w-5xl'>
            <VerificationJourney />
          </MarketingContainer>
        </section>

        <section
          id='industries'
          aria-labelledby='industries-heading'
          className='scroll-mt-24 bg-surface py-16 sm:py-20 lg:py-24'
        >
          <MarketingContainer>
            <div className='mb-8 grid gap-4 sm:mb-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end'>
              <div>
                <SectionEyebrow>Flexible by design</SectionEyebrow>
                <h2
                  id='industries-heading'
                  className='mt-4 text-3xl leading-tight font-semibold tracking-normal sm:text-4xl'
                >
                  Built for every supply chain.
                </h2>
              </div>
              <p className='max-w-[42ch] text-sm leading-6 text-foreground-muted sm:text-base'>
                Apply controls at the batch level, then learn from verification
                activity at the item level.
              </p>
            </div>
            <IndustrySwitcher />
          </MarketingContainer>
        </section>

        <section
          id='how-it-works'
          aria-labelledby='how-heading'
          className='scroll-mt-24 border-y border-border bg-background py-16 sm:py-20 lg:py-24'
        >
          <MarketingContainer>
            <div className='max-w-2xl'>
              <SectionEyebrow>A connected product record</SectionEyebrow>
              <h2
                id='how-heading'
                className='mt-4 text-3xl leading-tight font-semibold tracking-normal sm:text-4xl'
              >
                How Naorijo works.
              </h2>
              <p className='mt-4 text-base leading-7 text-foreground-muted'>
                One clear structure connects what you make to the people who
                want to know it is genuine.
              </p>
            </div>

            <ol className='mt-12 grid gap-8 md:grid-cols-3 md:gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-start'>
              {steps.map((step, index) => (
                <Fragment key={step.number}>
                  <li className='relative z-10 min-w-0'>
                    <span className='mb-5 grid size-14 place-items-center rounded-full border-4 border-background bg-brand-soft text-lg font-bold text-brand ring-1 ring-brand/15'>
                      {step.number}
                    </span>
                    <p className='mb-3 inline-flex rounded-md border border-brand/20 bg-surface px-2 py-1 font-mono text-xs font-semibold text-brand'>
                      {step.hierarchy}
                    </p>
                    <h3 className='text-xl font-semibold'>{step.title}</h3>
                    <p className='mt-2 max-w-[36ch] text-sm leading-6 text-foreground-muted sm:text-base'>
                      {step.text}
                    </p>
                  </li>
                  {index < steps.length - 1 && (
                    <FiArrowRight
                      key={`connector-${step.number}`}
                      aria-hidden='true'
                      className='hidden self-start mt-5 text-brand/45 lg:block'
                    />
                  )}
                </Fragment>
              ))}
            </ol>

            <div
              id='security'
              className='scroll-mt-24 mt-14 border-t border-border pt-7 sm:mt-16'
            >
              <div className='mb-5 flex flex-wrap items-baseline justify-between gap-3'>
                <h3 className='text-lg font-semibold'>
                  Security with a clear scope
                </h3>
                <p className='max-w-[56ch] text-sm leading-6 text-foreground-muted'>
                  Verification supports your quality processes; it does not
                  replace them or promise that counterfeiting is impossible.
                </p>
              </div>
              <dl className='grid gap-5 sm:grid-cols-3 sm:gap-8'>
                {securityPrinciples.map(([title, text]) => (
                  <div
                    key={title}
                    className='border-l-2 border-brand-soft pl-4'
                  >
                    <dt className='font-semibold'>{title}</dt>
                    <dd className='mt-1 text-sm leading-6 text-foreground-muted'>
                      {text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </MarketingContainer>
        </section>

        <section className='px-4 py-14 sm:px-6 sm:py-20 lg:px-8'>
          <MarketingContainer className='relative isolate overflow-hidden rounded-3xl bg-(--green-dark) px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14'>
            <div
              aria-hidden='true'
              className='pointer-events-none absolute inset-0 -z-10 opacity-70'
              style={{
                backgroundImage:
                  'repeating-radial-gradient(circle at 92% 8%, transparent 0 12px, rgba(204,230,214,.11) 12px 13px)',
              }}
            />
            <div className='grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end'>
              <div className='max-w-2xl'>
                <p className='text-xs font-semibold uppercase tracking-wider text-accent'>
                  Make the first batch count
                </p>
                <h2 className='mt-3 text-3xl leading-tight font-semibold sm:text-4xl'>
                  Put a trusted identity on your next product.
                </h2>
                <p className='mt-4 max-w-[54ch] text-sm leading-6 text-white/75 sm:text-base'>
                  Bring your product details and team together, then give every
                  customer a simple way to check.
                </p>
              </div>
              <div className='grid gap-3 sm:grid-cols-[auto_minmax(18rem,1fr)] sm:items-center'>
                <ButtonLink
                  href='/register-company'
                  variant='accent'
                  className='w-full sm:w-auto'
                >
                  Onboard a product batch <FiArrowRight aria-hidden='true' />
                </ButtonLink>
                <QuickVerificationForm />
              </div>
            </div>
          </MarketingContainer>
        </section>
      </main>

      <footer className='border-t border-border py-7 text-sm text-foreground-muted'>
        <MarketingContainer className='flex flex-wrap items-center justify-between gap-5'>
          <Link href='/' aria-label='Naorijo home'>
            <Logo />
          </Link>
          <nav aria-label='Footer' className='flex flex-wrap gap-x-5 gap-y-2'>
            <Link href='/verify' className='hover:text-foreground'>
              Verify a code
            </Link>
            <Link href='/login' className='hover:text-foreground'>
              Log in
            </Link>
            <Link href='/register-company' className='hover:text-foreground'>
              Register company
            </Link>
          </nav>
          <span>&copy; {new Date().getFullYear()} Naorijo</span>
        </MarketingContainer>
      </footer>
    </div>
  );
}
