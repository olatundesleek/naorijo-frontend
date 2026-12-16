import {
  DetailRow,
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function BatchesPage() {
  return (
    <>
      <PageIntro
        eyebrow='Product operations'
        title='Batches'
        description='Organize production runs under a product and keep item generation tied to the right batch.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]'>
        <PreviewPanel
          title='Batch register'
          description='Select a product context to review its production batches.'
        >
          <EmptyState title='No batches to display'>
            Batch records will be listed here once products and production runs
            are available.
          </EmptyState>
        </PreviewPanel>
        <PreviewPanel title='Batch structure'>
          <div className='px-5 py-2'>
            <DetailRow label='Product' value='Parent catalog record' />
            <DetailRow label='Batch' value='Production run' />
            <DetailRow label='Items' value='Verification units' />
          </div>
        </PreviewPanel>
      </div>
    </>
  );
}
