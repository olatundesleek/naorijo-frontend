'use client';

import { useState } from 'react';
import { FiCheckCircle, FiShield } from 'react-icons/fi';
import { PillToggle } from './ui';

const INDUSTRIES = [
  { id: 'pharma', label: 'Pharmaceuticals & Health' },
  { id: 'consumer', label: 'Consumer Goods & Beauty' },
  { id: 'electronics', label: 'Electronics & Parts' },
  { id: 'food', label: 'Food & Agriculture' },
] as const;

type IndustryId = (typeof INDUSTRIES)[number]['id'];

const INDUSTRY_DETAILS: Record<
  IndustryId,
  {
    challenge: string;
    batchPolicy: string;
    itemTelemetry: string;
    receipt: {
      product: string;
      batchId: string;
      manufactured: string;
      warrantyExpiry: string;
      seal: string;
    };
  }
> = {
  pharma: {
    challenge:
      'Products pass through complex distribution networks, where a copied pack can put patient confidence at risk.',
    batchPolicy:
      'Keep release, expiry, and handling rules attached to the production batch.',
    itemTelemetry:
      'See whether each pack has been checked before, and when its identity is queried.',
    receipt: {
      product: 'Cardiwell 20 mg tablets',
      batchId: 'RX-2408 · Ibadan facility',
      manufactured: '18 Aug 2026',
      warrantyExpiry: 'Expires 18 Aug 2028',
      seal: 'Verified · First public check',
    },
  },
  consumer: {
    challenge:
      'Popular beauty and household products are easy to imitate, while customers have few ways to confirm what is inside.',
    batchPolicy:
      'Record ingredients, production details, and quality notes once for each run.',
    itemTelemetry:
      'Give every bottle or package its own identity and a visible verification history.',
    receipt: {
      product: 'Field Notes botanical serum',
      batchId: 'FN-118 · Accra studio',
      manufactured: '02 Nov 2026',
      warrantyExpiry: 'Best before 02 Nov 2028',
      seal: 'Verified · No prior checks',
    },
  },
  electronics: {
    challenge:
      'Replacement parts and components can be swapped or misrepresented across long repair and resale journeys.',
    batchPolicy:
      'Attach supplier, compatibility, and inspection records to the component batch.',
    itemTelemetry:
      'Check an individual part’s origin and whether its verification code was used before.',
    receipt: {
      product: 'NX-4 power module',
      batchId: 'NX4-77 · Shenzhen line 2',
      manufactured: '06 Dec 2026',
      warrantyExpiry: 'Warranty valid to 06 Dec 2028',
      seal: 'Verified · Warranty active',
    },
  },
  food: {
    challenge:
      'Ingredients move from farm to shelf through many hands, making origin and handling difficult to communicate.',
    batchPolicy:
      'Keep harvest, origin, and processing details together for each food lot.',
    itemTelemetry:
      'Let a customer check the product identity and see the batch context behind it.',
    receipt: {
      product: 'Single-origin cocoa nibs',
      batchId: 'CO-592 · Ashanti Region',
      manufactured: '11 May 2026',
      warrantyExpiry: 'Best before 11 May 2028',
      seal: 'Verified · Origin recorded',
    },
  },
};

export default function IndustrySwitcher() {
  const [industry, setIndustry] = useState<IndustryId>('pharma');
  const details = INDUSTRY_DETAILS[industry];

  return (
    <div className='grid gap-5'>
      <PillToggle
        options={[...INDUSTRIES]}
        value={industry}
        onChange={(value) => setIndustry(value as IndustryId)}
        className='w-full'
      />

      <div className='grid gap-8 rounded-2xl border border-border bg-surface p-6 shadow-card md:grid-cols-[minmax(0,1.05fr)_minmax(18rem,.95fr)] md:p-8'>
        <div className='grid content-start gap-6'>
          <div>
            <p className='text-xs font-semibold uppercase tracking-wider text-eyebrow'>
              Industry context
            </p>
            <h3 className='mt-2 text-2xl leading-tight font-semibold'>
              {INDUSTRIES.find((item) => item.id === industry)?.label}
            </h3>
            <p className='mt-3 max-w-[54ch] leading-7 text-foreground-muted'>
              {details.challenge}
            </p>
          </div>

          <dl className='grid gap-4 border-t border-border pt-5'>
            <div className='grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5'>
              <dt className='flex items-center gap-2 font-semibold'>
                <FiShield
                  className='size-4 shrink-0 text-brand'
                  aria-hidden='true'
                />
                Batch-level policy
              </dt>
              <dd className='text-sm leading-6 text-foreground-muted'>
                {details.batchPolicy}
              </dd>
            </div>
            <div className='grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5'>
              <dt className='flex items-center gap-2 font-semibold'>
                <FiCheckCircle
                  className='size-4 shrink-0 text-brand'
                  aria-hidden='true'
                />
                Item-level telemetry
              </dt>
              <dd className='text-sm leading-6 text-foreground-muted'>
                {details.itemTelemetry}
              </dd>
            </div>
          </dl>
        </div>

        <aside
          aria-label='Live consumer receipt'
          className='grid content-start gap-4 rounded-xl bg-(--green-dark) p-5 text-white sm:p-6'
        >
          <div className='flex items-center justify-between gap-3 border-b border-white/15 pb-4'>
            <div>
              <p className='text-xs font-semibold uppercase tracking-wider text-white/60'>
                Live Consumer Receipt
              </p>
              <h4 className='mt-1 font-semibold'>Verified item record</h4>
            </div>
            <span className='grid size-9 place-items-center rounded-full bg-accent text-brand'>
              <FiCheckCircle aria-hidden='true' />
            </span>
          </div>
          <dl className='grid gap-3'>
            {[
              ['Product', details.receipt.product],
              ['Batch ID', details.receipt.batchId],
              ['Manufacture date', details.receipt.manufactured],
              ['Warranty / expiry', details.receipt.warrantyExpiry],
              ['Verification seal', details.receipt.seal],
            ].map(([label, value]) => (
              <div
                key={label}
                className='grid gap-0.5 border-b border-white/10 pb-3 last:border-0 last:pb-0'
              >
                <dt className='text-xs text-white/55'>{label}</dt>
                <dd className='text-sm font-medium text-white'>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
