import Link from 'next/link';
import { LuUsers } from 'react-icons/lu';
import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function MembersPage() {
  return (
    <>
      <PageIntro
        eyebrow='People'
        title='Members'
        description='Review the people who have access to this company workspace.'
      />
      <PreviewPanel
        title='Company members'
        description='Membership and access details for this workspace.'
      >
        <div className='overflow-x-auto'>
          <table className='w-full min-w-[32rem] border-collapse text-left'>
            <caption className='sr-only'>Company members</caption>
            <thead>
              <tr className='bg-[#f8faf7] text-[.65rem] uppercase tracking-[.08em] text-[#78847d]'>
                <th className='px-5 py-3 font-bold'>Member</th>
                <th className='px-5 py-3 font-bold'>Role</th>
                <th className='px-5 py-3 font-bold'>Access</th>
              </tr>
            </thead>
          </table>
        </div>
        <EmptyState title='No members to display'>
          Workspace members will appear here when company access is configured.
        </EmptyState>
        <div className='border-t border-border px-5 py-3 text-center sm:text-left'>
          <Link
            className='inline-flex items-center gap-2 text-[.78rem] font-bold text-[#165b4c] hover:underline'
            href='/workspace/invitations'
          >
            <LuUsers size={15} aria-hidden='true' />
            Review invitations
          </Link>
        </div>
      </PreviewPanel>
    </>
  );
}
