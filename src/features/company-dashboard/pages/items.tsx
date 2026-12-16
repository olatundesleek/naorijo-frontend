import {
  DetailRow,
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function ItemsPage() {
  return (
    <>
      <PageIntro
        eyebrow='Product operations'
        title='Items'
        description='Review item-level verification records generated for a product batch.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,.8fr)]'>
        <PreviewPanel
          title='Batch items'
          description='Item records are scoped to a selected batch.'
        >
          <EmptyState title='Choose a batch to see item records'>
            Item-level records will appear here when a batch is available.
            Sensitive verification codes are not shown in this view.
          </EmptyState>
        </PreviewPanel>
        <PreviewPanel title='Record handling'>
          <div className='px-5 py-2'>
            <DetailRow label='Scope' value='Selected production batch' />
            <DetailRow label='Codes' value='Hidden in operational views' />
            <DetailRow label='Status' value='Shown with each item record' />
          </div>
        </PreviewPanel>
      </div>
    </>
  );
}
