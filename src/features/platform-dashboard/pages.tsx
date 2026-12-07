import Link from 'next/link';
import {
  LuArrowUpRight,
  LuBuilding2,
  LuClipboardList,
  LuShieldCheck,
} from 'react-icons/lu';
import { platformNavigation } from '@/features/platform-dashboard/navigation';
import {
  DetailRow,
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard-preview/components/page-primitives';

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

export function CompaniesPage() {
  return (
    <>
      <PageIntro
        eyebrow='Directory'
        title='Companies'
        description='Review organizations registered on the product verification platform.'
      />
      <PreviewPanel
        title='Company directory'
        description='Organization identity and platform status will be listed here.'
      >
        <div className='overflow-x-auto'>
          <table className='w-full min-w-[36rem] border-collapse text-left'>
            <caption className='sr-only'>Platform company directory</caption>
            <thead>
              <tr className='bg-[#f8f8fb] text-[.65rem] uppercase tracking-[.08em] text-[#77758d]'>
                <th className='px-5 py-3 font-bold'>Company</th>
                <th className='px-5 py-3 font-bold'>Status</th>
                <th className='px-5 py-3 font-bold'>Plan</th>
                <th className='px-5 py-3 font-bold'>Created</th>
              </tr>
            </thead>
          </table>
        </div>
        <EmptyState title='No companies to display'>
          Registered organizations will appear here when platform data is
          connected.
        </EmptyState>
      </PreviewPanel>
    </>
  );
}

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

export function PlansPage() {
  return (
    <>
      <PageIntro
        eyebrow='Governance'
        title='Plans'
        description='Review the plan definitions available to companies on the platform.'
      />
      <PreviewPanel
        title='Plan catalog'
        description='Plan names and included capabilities will be presented here.'
      >
        <div className='overflow-x-auto'>
          <table className='w-full min-w-[34rem] border-collapse text-left'>
            <caption className='sr-only'>Platform plan catalog</caption>
            <thead>
              <tr className='bg-[#f8f8fb] text-[.65rem] uppercase tracking-[.08em] text-[#77758d]'>
                <th className='px-5 py-3 font-bold'>Plan</th>
                <th className='px-5 py-3 font-bold'>Availability</th>
                <th className='px-5 py-3 font-bold'>Capabilities</th>
              </tr>
            </thead>
          </table>
        </div>
        <EmptyState title='No plans to display'>
          Available plans will appear here when platform configuration is
          connected.
        </EmptyState>
      </PreviewPanel>
    </>
  );
}

export function OnboardingPage() {
  return (
    <>
      <PageIntro
        eyebrow='Governance'
        title='Company onboarding'
        description='A structured view of the steps used to bring a new company workspace onto the platform.'
      />
      <div className='grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,.8fr)]'>
        <PreviewPanel
          title='Onboarding stages'
          description='Company onboarding will be guided through these distinct stages.'
        >
          <ol className='m-0 list-none px-5 py-2'>
            <li className='flex gap-4 border-b border-border py-4'>
              <span className='grid size-7 shrink-0 place-items-center rounded-full bg-[#eeedf7] text-[.72rem] font-bold text-[#53517c]'>
                1
              </span>
              <div>
                <h3 className='m-0 text-[.82rem] font-bold text-[#3b3a5e]'>
                  Company profile
                </h3>
                <p className='mb-0 mt-1 text-[.75rem] text-[#77758b]'>
                  Establish the organization identity and workspace record.
                </p>
              </div>
            </li>
            <li className='flex gap-4 border-b border-border py-4'>
              <span className='grid size-7 shrink-0 place-items-center rounded-full bg-[#eeedf7] text-[.72rem] font-bold text-[#53517c]'>
                2
              </span>
              <div>
                <h3 className='m-0 text-[.82rem] font-bold text-[#3b3a5e]'>
                  Initial company access
                </h3>
                <p className='mb-0 mt-1 text-[.75rem] text-[#77758b]'>
                  Identify the first company administrator and access handoff.
                </p>
              </div>
            </li>
            <li className='flex gap-4 py-4'>
              <span className='grid size-7 shrink-0 place-items-center rounded-full bg-[#eeedf7] text-[.72rem] font-bold text-[#53517c]'>
                3
              </span>
              <div>
                <h3 className='m-0 text-[.82rem] font-bold text-[#3b3a5e]'>
                  Workspace readiness
                </h3>
                <p className='mb-0 mt-1 text-[.75rem] text-[#77758b]'>
                  Confirm that the company can begin configuring its catalog.
                </p>
              </div>
            </li>
          </ol>
        </PreviewPanel>
        <div className='rounded-xl border border-[#deddef] bg-[#f1f0f8] p-5'>
          <div className='mb-3 grid size-9 place-items-center rounded-lg bg-white text-[#53517c]'>
            <LuBuilding2 size={17} aria-hidden='true' />
          </div>
          <h2 className='m-0 text-[.9rem] font-bold text-[#3b3a5e]'>
            Onboarding preview
          </h2>
          <p className='mb-0 mt-2 text-[.77rem] leading-relaxed text-[#6b6987]'>
            This view describes the onboarding structure only. It does not
            create companies or send invitations.
          </p>
          <Link
            href='/dashboard-preview/platform/companies'
            className='mt-4 inline-flex items-center gap-2 text-[.77rem] font-bold text-[#53517c] hover:underline'
          >
            View company directory{' '}
            <LuArrowUpRight size={15} aria-hidden='true' />
          </Link>
        </div>
      </div>
    </>
  );
}
