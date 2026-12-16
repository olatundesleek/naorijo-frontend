import {
  DetailRow,
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function PlatformMembersPage() {
  return (
    <>
      <PageIntro
        eyebrow='Directory'
        title='Platform members'
        description='Review the people with platform-level administration access.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]'>
        <PreviewPanel
          title='Platform member directory'
          description='Platform roles are distinct from membership in an individual company.'
        >
          <div className='overflow-x-auto'>
            <table className='w-full min-w-[32rem] border-collapse text-left'>
              <caption className='sr-only'>Platform member directory</caption>
              <thead>
                <tr className='bg-[#f8f8fb] text-[.65rem] uppercase tracking-[.08em] text-[#77758d]'>
                  <th className='px-5 py-3 font-bold'>Member</th>
                  <th className='px-5 py-3 font-bold'>Platform role</th>
                  <th className='px-5 py-3 font-bold'>Access</th>
                </tr>
              </thead>
            </table>
          </div>
          <EmptyState title='No platform members to display'>
            Platform accounts will be listed here when administration data is
            connected.
          </EmptyState>
        </PreviewPanel>
        <PreviewPanel title='Scope distinction'>
          <div className='px-5 py-2'>
            <DetailRow
              label='Platform access'
              value='Administration environment'
            />
            <DetailRow label='Company access' value='Managed separately' />
          </div>
        </PreviewPanel>
      </div>
    </>
  );
}
