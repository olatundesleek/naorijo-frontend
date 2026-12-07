import Link from 'next/link';
import {
  LuArrowUpRight,
  LuDownload,
  LuLockKeyhole,
  LuPackage,
  LuUsers,
} from 'react-icons/lu';
import { companyNavigation } from '@/features/company-dashboard/navigation';
import {
  DetailRow,
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard-preview/components/page-primitives';

const companyLinks = companyNavigation.flatMap((group) => group.items);

function LinkGrid({ labels }: { labels: string[] }) {
  const items = companyLinks.filter((item) => labels.includes(item.label));
  return (
    <div className='grid gap-2 sm:grid-cols-2'>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className='group flex min-h-[4.1rem] items-center gap-3 rounded-lg border border-border bg-white px-3.5 py-3 transition-colors hover:border-[#bfd3c2] hover:bg-[#fbfdf9]'
          >
            <span className='grid size-8 shrink-0 place-items-center rounded-lg bg-[#edf4eb] text-[#165b4c]'>
              <Icon size={16} aria-hidden='true' />
            </span>
            <span className='min-w-0 flex-1 text-[.8rem] font-bold text-[#34483f]'>
              {item.label}
            </span>
            <LuArrowUpRight
              size={15}
              aria-hidden='true'
              className='text-[#929d95] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
            />
          </Link>
        );
      })}
    </div>
  );
}

export function CompanyOverviewPage() {
  return (
    <>
      <PageIntro
        eyebrow='Company workspace'
        title='Your operations, in one place'
        description='A clear view of the tools used to organize products, production batches, and verification operations.'
      />
      <div className='grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(17rem,.8fr)]'>
        <div className='space-y-5'>
          <section className='relative overflow-hidden rounded-xl border border-[#d9e7da] bg-[#f0f6ed] p-5 sm:p-7'>
            <div className='relative z-10 max-w-[37rem]'>
              <p className='mb-2 text-[.64rem] font-extrabold uppercase tracking-[.12em] text-[#53785c]'>
                Workspace overview
              </p>
              <h2 className='m-0 font-[Manrope,sans-serif] text-[1.2rem] font-extrabold text-[#1d4437] sm:text-[1.4rem]'>
                Build a reliable product record
              </h2>
              <p className='mb-0 mt-2 max-w-[32rem] text-[.82rem] leading-relaxed text-[#5e7465]'>
                Start with your catalog, then organize batches and item-level
                verification as your workspace takes shape.
              </p>
            </div>
            <div
              className='absolute -right-4 -top-8 hidden size-40 rotate-12 border-[1.5rem] border-[#deebd9] sm:block'
              aria-hidden='true'
            />
          </section>
          <PreviewPanel
            title='Product and verification activity'
            description='Workspace activity will appear here when connected to your company data.'
          >
            <EmptyState title='No activity to show yet'>
              Products, batches, and verification activity will be summarized
              here.
            </EmptyState>
          </PreviewPanel>
        </div>
        <aside className='space-y-5'>
          <PreviewPanel
            title='Workspace shortcuts'
            description='Move directly to a core area.'
          >
            <div className='p-4'>
              <LinkGrid labels={['Products', 'Batches', 'Items', 'Exports']} />
            </div>
          </PreviewPanel>
          <div className='rounded-xl border border-[#e1e9e2] bg-white px-5 py-4'>
            <div className='flex items-center gap-2 text-[#45694f]'>
              <LuLockKeyhole size={17} aria-hidden='true' />
              <h2 className='m-0 text-[.82rem] font-bold'>
                Verification-first workspace
              </h2>
            </div>
            <p className='mb-0 mt-2 text-[.76rem] leading-relaxed text-[#738078]'>
              Policy, team access, and export controls are grouped in the
              navigation for easy review.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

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
            href='/dashboard-preview/company/invitations'
          >
            <LuUsers size={15} aria-hidden='true' />
            Review invitations
          </Link>
        </div>
      </PreviewPanel>
    </>
  );
}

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

export function ExportsPage() {
  return (
    <>
      <PageIntro
        eyebrow='Product operations'
        title='Exports'
        description='Find prepared print exports and review their availability before secure handling.'
      />
      <div className='mb-5 flex gap-3 rounded-xl border border-[#eadfbd] bg-[#fffaf0] px-4 py-3.5 text-[#735b2b] sm:px-5'>
        <LuLockKeyhole
          size={18}
          className='mt-0.5 shrink-0'
          aria-hidden='true'
        />
        <p className='m-0 text-[.78rem] leading-relaxed'>
          <strong className='font-bold'>Sensitive material.</strong> Export
          files may contain one-time print data. Access and retention should be
          limited to the people and systems that need them.
        </p>
      </div>
      <PreviewPanel
        title='Print exports'
        description='Prepared files and their availability will be shown in this register.'
      >
        <EmptyState title='No exports are available'>
          Exports created for production batches will appear here. No files are
          available in this preview.
        </EmptyState>
      </PreviewPanel>
      <div className='mt-5 grid gap-3 sm:grid-cols-2'>
        <div className='flex items-start gap-3 rounded-lg border border-border bg-white p-4'>
          <LuDownload
            size={17}
            className='mt-0.5 shrink-0 text-[#165b4c]'
            aria-hidden='true'
          />
          <p className='m-0 text-[.77rem] leading-relaxed text-[#65736c]'>
            Only download exports through an authorized workflow.
          </p>
        </div>
        <div className='flex items-start gap-3 rounded-lg border border-border bg-white p-4'>
          <LuPackage
            size={17}
            className='mt-0.5 shrink-0 text-[#165b4c]'
            aria-hidden='true'
          />
          <p className='m-0 text-[.77rem] leading-relaxed text-[#65736c]'>
            Keep each print export associated with its intended batch.
          </p>
        </div>
      </div>
    </>
  );
}

export function CompanyPolicyPage() {
  return (
    <>
      <PageIntro
        eyebrow='Configuration'
        title='Company policy'
        description='Set the company-wide defaults that guide product verification behavior.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,.8fr)]'>
        <PreviewPanel
          title='Policy areas'
          description='Company-level defaults can establish consistent handling across the catalog.'
        >
          <div className='px-5 py-2'>
            <DetailRow label='Repeated scans' value='Not configured' />
            <DetailRow
              label='Blocked or invalid codes'
              value='Not configured'
            />
            <DetailRow label='Escalation guidance' value='Not configured' />
          </div>
        </PreviewPanel>
        <div className='rounded-xl border border-[#dce8dd] bg-[#f0f6ed] p-5'>
          <h2 className='m-0 text-[.9rem] font-bold text-[#254a3b]'>
            Default behavior
          </h2>
          <p className='mb-0 mt-2 text-[.78rem] leading-relaxed text-[#617668]'>
            Company policy is the baseline. Product-specific policy may refine
            behavior for an individual product.
          </p>
          <Link
            href='/dashboard-preview/company/product-policy'
            className='mt-4 inline-flex items-center gap-2 text-[.77rem] font-bold text-[#165b4c] hover:underline'
          >
            View product policy <LuArrowUpRight size={15} aria-hidden='true' />
          </Link>
        </div>
      </div>
    </>
  );
}

export function ProductPolicyPage() {
  return (
    <>
      <PageIntro
        eyebrow='Configuration'
        title='Product policy'
        description='Review verification behavior tailored to an individual product.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]'>
        <PreviewPanel
          title='Product policies'
          description='Policy details are associated with a product in the company catalog.'
        >
          <EmptyState title='No product selected'>
            Add or select a product from the catalog to review its verification
            policy.
          </EmptyState>
        </PreviewPanel>
        <div className='rounded-xl border border-border bg-white p-5'>
          <div className='mb-3 grid size-9 place-items-center rounded-lg bg-[#edf4eb] text-[#165b4c]'>
            <LuPackage size={17} aria-hidden='true' />
          </div>
          <h2 className='m-0 text-[.86rem] font-bold text-[#34483f]'>
            Product-level context
          </h2>
          <p className='mb-0 mt-2 text-[.76rem] leading-relaxed text-[#75817b]'>
            A product policy can describe verification behavior for a single
            catalog entry without changing company defaults.
          </p>
        </div>
      </div>
    </>
  );
}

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
