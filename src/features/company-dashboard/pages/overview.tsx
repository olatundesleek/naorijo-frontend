import Link from 'next/link';
import { LuArrowUpRight, LuLockKeyhole } from 'react-icons/lu';
import { companyNavigation } from '@/features/company-dashboard/navigation';
import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

const companyLinks = companyNavigation.flatMap((group) => group.items);

function LinkGrid({
  labels,
  companyId,
}: {
  labels: string[];
  companyId: string;
}) {
  const items = companyLinks.filter((item) => labels.includes(item.label));
  return (
    <div className='grid gap-2 sm:grid-cols-2'>
      {items.map((item) => {
        const Icon = item.icon;
        const href = `${item.href}?company=${encodeURIComponent(companyId)}`;
        return (
          <Link
            key={item.href}
            href={href}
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

export function CompanyOverviewPage({ companyId }: { companyId: string }) {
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
              <LinkGrid
                labels={['Products', 'Batches', 'Items', 'Exports']}
                companyId={companyId}
              />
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
