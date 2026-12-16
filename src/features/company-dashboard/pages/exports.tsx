import { LuDownload, LuLockKeyhole, LuPackage } from 'react-icons/lu';
import {
  EmptyState,
  PageIntro,
  PreviewPanel,
} from '@/features/dashboard/components/page-primitives';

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
