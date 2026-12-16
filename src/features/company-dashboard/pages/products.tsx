import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

export function ProductsPage() {
  return (
    <>
      <PageIntro
        eyebrow='Product operations'
        title='Products'
        description='Maintain the catalog of products that will be represented in your verification workspace.'
      />
      <PreviewPanel
        title='Product catalog'
        description='Products provide the foundation for batches, item records, and product-level policy.'
      >
        <div className='overflow-x-auto'>
          <table className='w-full min-w-[35rem] border-collapse text-left'>
            <caption className='sr-only'>Company product catalog</caption>
            <thead>
              <tr className='bg-[#f8faf7] text-[.65rem] uppercase tracking-[.08em] text-[#78847d]'>
                <th className='px-5 py-3 font-bold'>Product</th>
                <th className='px-5 py-3 font-bold'>SKU</th>
                <th className='px-5 py-3 font-bold'>Verification setup</th>
                <th className='px-5 py-3 font-bold'>Updated</th>
              </tr>
            </thead>
          </table>
        </div>
        <EmptyState title='Your catalog is empty'>
          Products added to the workspace will appear here. This preview is not
          connected to live company data.
        </EmptyState>
      </PreviewPanel>
    </>
  );
}
