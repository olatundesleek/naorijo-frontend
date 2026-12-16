import {
  DetailRow,
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function InvitationsPage() {
  return (
    <>
      <PageIntro
        eyebrow='People'
        title='Invitations'
        description='Track invitations issued to people who may need access to this company workspace.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(17rem,.85fr)]'>
        <PreviewPanel
          title='Pending invitations'
          description='Invitation status and recipient details will be organized here.'
        >
          <EmptyState title='No pending invitations'>
            Invitations will appear here when the workspace invitation flow is
            connected.
          </EmptyState>
        </PreviewPanel>
        <PreviewPanel title='Invitation lifecycle'>
          <div className='px-5 py-2'>
            <DetailRow
              label='Issued'
              value='Invitation is sent to a recipient'
            />
            <DetailRow label='Accepted' value='Recipient confirms access' />
            <DetailRow label='Joined' value='Membership becomes active' />
          </div>
        </PreviewPanel>
      </div>
    </>
  );
}
