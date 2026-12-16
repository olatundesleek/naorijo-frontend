import Link from 'next/link';
import { LuArrowUpRight, LuBuilding2 } from 'react-icons/lu';
import {
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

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
            href='/platform/companies'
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
