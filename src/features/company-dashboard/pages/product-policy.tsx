import { LuPackage } from 'react-icons/lu';
import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function ProductPolicyPage() {
  return (
    <>
      <PageIntro
        eyebrow='Configuration'
        title='Product policy'
        description='Review verification behavior tailored to an individual product.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]'>
        <PreviewPanel
          title='Product policies'
          description='Policy details are associated with a product in the company catalog.'
        >
          <EmptyState title='No product selected'>
            Add or select a product from the catalog to review its verification
            policy.
          </EmptyState>
        </PreviewPanel>
        <div className='rounded-xl border border-border bg-white p-5'>
          <div className='mb-3 grid size-9 place-items-center rounded-lg bg-[#edf4eb] text-[#165b4c]'>
            <LuPackage size={17} aria-hidden='true' />
          </div>
          <h2 className='m-0 text-[.86rem] font-bold text-[#34483f]'>
            Product-level context
          </h2>
          <p className='mb-0 mt-2 text-[.76rem] leading-relaxed text-[#75817b]'>
            A product policy can describe verification behavior for a single
            catalog entry without changing company defaults.
          </p>
        </div>
      </div>
    </>
  );
}
