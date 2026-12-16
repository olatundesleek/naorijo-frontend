import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function PlansPage() {
  return (
    <>
      <PageIntro
        eyebrow='Governance'
        title='Plans'
        description='Review the plan definitions available to companies on the platform.'
      />
      <PreviewPanel
        title='Plan catalog'
        description='Plan names and included capabilities will be presented here.'
      >
        <div className='overflow-x-auto'>
          <table className='w-full min-w-[34rem] border-collapse text-left'>
            <caption className='sr-only'>Platform plan catalog</caption>
            <thead>
              <tr className='bg-[#f8f8fb] text-[.65rem] uppercase tracking-[.08em] text-[#77758d]'>
                <th className='px-5 py-3 font-bold'>Plan</th>
                <th className='px-5 py-3 font-bold'>Availability</th>
                <th className='px-5 py-3 font-bold'>Capabilities</th>
              </tr>
            </thead>
          </table>
        </div>
        <EmptyState title='No plans to display'>
          Available plans will appear here when platform configuration is
          connected.
        </EmptyState>
      </PreviewPanel>
    </>
  );
}
