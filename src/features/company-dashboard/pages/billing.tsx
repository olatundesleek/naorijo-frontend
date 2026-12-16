import {
  DetailRow,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function BillingPage() {
  return (
    <>
      <PageIntro
        eyebrow='Configuration'
        title='Billing'
        description='Review the subscription and billing details associated with this company workspace.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(16rem,.75fr)]'>
        <PreviewPanel
          title='Subscription overview'
          description='Plan, renewal, and billing contact information will be grouped here.'
        >
          <div className='px-5 py-2'>
            <DetailRow label='Current plan' value='Not connected' />
            <DetailRow label='Billing period' value='Not available' />
            <DetailRow label='Next renewal' value='Not available' />
          </div>
        </PreviewPanel>
        <div className='rounded-xl border border-border bg-white p-5'>
          <h2 className='m-0 text-[.88rem] font-bold text-[#34483f]'>
            Billing history
          </h2>
          <p className='mb-0 mt-2 text-[.77rem] leading-relaxed text-[#75817b]'>
            Invoices and payment records will be available here when billing is
            connected.
          </p>
        </div>
      </div>
    </>
  );
}
