import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function CompaniesPage() {
  return (
    <>
      <PageIntro
        eyebrow='Directory'
        title='Companies'
        description='Review organizations registered on the product verification platform.'
      />
      <PreviewPanel
        title='Company directory'
        description='Organization identity and platform status will be listed here.'
      >
        <div className='overflow-x-auto'>
          <table className='w-full min-w-[36rem] border-collapse text-left'>
            <caption className='sr-only'>Platform company directory</caption>
            <thead>
              <tr className='bg-[#f8f8fb] text-[.65rem] uppercase tracking-[.08em] text-[#77758d]'>
                <th className='px-5 py-3 font-bold'>Company</th>
                <th className='px-5 py-3 font-bold'>Status</th>
                <th className='px-5 py-3 font-bold'>Plan</th>
                <th className='px-5 py-3 font-bold'>Created</th>
              </tr>
            </thead>
          </table>
        </div>
        <EmptyState title='No companies to display'>
          Registered organizations will appear here when platform data is
          connected.
        </EmptyState>
      </PreviewPanel>
    </>
  );
}
