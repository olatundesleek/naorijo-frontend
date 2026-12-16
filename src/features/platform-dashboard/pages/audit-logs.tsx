import { LuClipboardList } from 'react-icons/lu';
import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function AuditLogsPage() {
  return (
    <>
      <PageIntro
        eyebrow='Governance'
        title='Audit logs'
        description='Trace platform-level events with a clear timeline and event context.'
      />
      <PreviewPanel
        title='Platform event log'
        description='Audit entries will include event context and timestamps when live records are available.'
      >
        <div className='grid grid-cols-[7rem_minmax(0,1fr)_8rem] gap-3 border-b border-border bg-[#f8f8fb] px-5 py-3 text-[.64rem] font-bold uppercase tracking-[.08em] text-[#77758d]'>
          <span>Time</span>
          <span>Event</span>
          <span>Actor</span>
        </div>
        <EmptyState title='No audit events to show'>
          Platform events will appear here in chronological order.
        </EmptyState>
      </PreviewPanel>
      <div className='mt-5 rounded-xl border border-[#e5e4ef] bg-[#f7f6fb] p-4 sm:p-5'>
        <div className='flex items-start gap-3'>
          <LuClipboardList
            size={18}
            className='mt-0.5 shrink-0 text-[#53517c]'
            aria-hidden='true'
          />
          <p className='m-0 text-[.78rem] leading-relaxed text-[#676582]'>
            Audit history is intended to make administrative changes reviewable
            and attributable.
          </p>
        </div>
      </div>
    </>
  );
}
