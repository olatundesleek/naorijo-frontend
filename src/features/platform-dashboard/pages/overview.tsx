import Link from 'next/link';
import { LuArrowUpRight, LuShieldCheck } from 'react-icons/lu';
import { platformNavigation } from '@/features/platform-dashboard/navigation';
import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

const platformLinks = platformNavigation.flatMap((group) => group.items);

function AdminLinks() {
  return (
    <div className='grid gap-2'>
      {platformLinks
        .filter((item) => item.label !== 'Overview')
        .map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className='group flex min-h-11 items-center gap-3 rounded-lg border border-[#e5e4ef] bg-white px-3.5 py-3 hover:border-[#c9c7e0] hover:bg-[#fcfbff]'
            >
              <span className='grid size-8 shrink-0 place-items-center rounded-lg bg-[#eeedf7] text-[#53517c]'>
                <Icon size={16} aria-hidden='true' />
              </span>
              <span className='flex-1 text-[.8rem] font-bold text-[#3d3b63]'>
                {item.label}
              </span>
              <LuArrowUpRight
                size={15}
                aria-hidden='true'
                className='text-[#9795ae] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
              />
            </Link>
          );
        })}
    </div>
  );
}

export function PlatformOverviewPage() {
  return (
    <>
      <PageIntro
        eyebrow='Platform administration'
        title='Platform operations'
        description='A dedicated workspace for platform-level oversight, company access, and governance.'
      />
      <div className='grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(17rem,.7fr)]'>
        <div className='space-y-5'>
          <section className='rounded-xl border border-[#deddef] bg-[#f1f0f8] p-5 sm:p-7'>
            <p className='mb-2 text-[.64rem] font-extrabold uppercase tracking-[.12em] text-[#66648c]'>
              Administration workspace
            </p>
            <h2 className='m-0 max-w-[34rem] font-[Manrope,sans-serif] text-[1.2rem] font-extrabold text-[#36345e] sm:text-[1.4rem]'>
              Oversight with a clear audit trail
            </h2>
            <p className='mb-0 mt-2 max-w-[34rem] text-[.82rem] leading-relaxed text-[#6b6987]'>
              Review organizations, platform membership, plans, and onboarding
              from a single administration surface.
            </p>
          </section>
          <PreviewPanel
            title='Administration activity'
            description='Platform-level activity will be available when connected to live data.'
          >
            <EmptyState title='No recent activity'>
              Company and governance events will be summarized here.
            </EmptyState>
          </PreviewPanel>
        </div>
        <aside className='space-y-5'>
          <PreviewPanel title='Administration areas'>
            <div className='p-4'>
              <AdminLinks />
            </div>
          </PreviewPanel>
          <div className='flex items-start gap-3 rounded-xl border border-[#e5e4ef] bg-white p-5'>
            <LuShieldCheck
              size={18}
              className='mt-0.5 shrink-0 text-[#53517c]'
              aria-hidden='true'
            />
            <p className='m-0 text-[.77rem] leading-relaxed text-[#6e6c84]'>
              This preview contains no company records or platform account data.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
