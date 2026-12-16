import Link from 'next/link';
import { LuArrowUpRight } from 'react-icons/lu';
import {
  DetailRow,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function CompanyPolicyPage() {
  return (
    <>
      <PageIntro
        eyebrow='Configuration'
        title='Company policy'
        description='Set the company-wide defaults that guide product verification behavior.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,.8fr)]'>
        <PreviewPanel
          title='Policy areas'
          description='Company-level defaults can establish consistent handling across the catalog.'
        >
          <div className='px-5 py-2'>
            <DetailRow label='Repeated scans' value='Not configured' />
            <DetailRow
              label='Blocked or invalid codes'
              value='Not configured'
            />
            <DetailRow label='Escalation guidance' value='Not configured' />
          </div>
        </PreviewPanel>
        <div className='rounded-xl border border-[#dce8dd] bg-[#f0f6ed] p-5'>
          <h2 className='m-0 text-[.9rem] font-bold text-[#254a3b]'>
            Default behavior
          </h2>
          <p className='mb-0 mt-2 text-[.78rem] leading-relaxed text-[#617668]'>
            Company policy is the baseline. Product-specific policy may refine
            behavior for an individual product.
          </p>
          <Link
            href='/workspace/product-policy'
            className='mt-4 inline-flex items-center gap-2 text-[.77rem] font-bold text-[#165b4c] hover:underline'
          >
            View product policy <LuArrowUpRight size={15} aria-hidden='true' />
          </Link>
        </div>
      </div>
    </>
  );
}
