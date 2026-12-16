import { Brand } from '@/components/ui';
import Link from 'next/link';

const features = [
  {
    number: '01',
    title: 'One clear source of truth',
    text: 'Keep products, production batches, and verification activity together in one considered workspace.',
  },
  {
    number: '02',
    title: 'Every code has a story',
    text: 'Generate verification items for a batch and follow their journey when customers check a product.',
  },
  {
    number: '03',
    title: 'Access with intention',
    text: 'Give teams the right level of access with company roles designed for the work they do.',
  },
  {
    number: '04',
    title: 'Policies that fit',
    text: 'Set how repeated or blocked code use should be handled, then adjust as your needs change.',
  },
];

export default function HomePage() {
  return (
    <main className='overflow-hidden bg-[#fbfcf9]'>
      <header className='sticky top-0 z-20 flex h-[5.2rem] items-center justify-between border-b border-[rgba(220,229,222,.5)] bg-[rgba(251,252,249,.8)] px-[clamp(1.25rem,7vw,7rem)] backdrop-blur-[18px] backdrop-saturate-150 max-[761px]:h-[4.4rem] max-[761px]:px-[1.1rem] [@media(prefers-reduced-transparency:reduce)]:bg-[#fbfcf9] [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none'>
        <Brand />
        <nav
          className='flex items-center gap-[clamp(1rem,3vw,2.5rem)] text-[.82rem] font-semibold text-[#536460] max-[761px]:gap-4'
          aria-label='Main navigation'
        >
          <a
            className='transition-colors hover:text-brand-hover max-[761px]:hidden'
            href='#how-it-works'
          >
            How it works
          </a>
          <a
            className='transition-colors hover:text-brand-hover max-[761px]:hidden'
            href='#features'
          >
            Platform
          </a>
          <Link
            className='transition-colors hover:text-brand-hover max-[761px]:hidden'
            href='/register-company'
          >
            Register company
          </Link>
          <a
            className='button button-secondary min-h-[2.55rem] px-[.95rem] py-[.65rem] max-[761px]:min-h-[2.35rem] max-[761px]:px-[.7rem] max-[761px]:py-[.55rem] max-[761px]:text-[.77rem]'
            href='/login'
          >
            Sign in <span aria-hidden='true'>↗</span>
          </a>
        </nav>
      </header>
      <section className='relative mx-auto grid min-h-168 max-w-360 grid-cols-[minmax(0,1fr)_minmax(22rem,.9fr)] items-center px-[clamp(1.25rem,8vw,8rem)] pt-18 pb-[4.3rem] max-[1051px]:grid-cols-[1.1fr_.9fr] max-[1051px]:px-[5vw] max-[761px]:min-h-0 max-[761px]:grid-cols-[minmax(0,1fr)] max-[761px]:px-[1.35rem] max-[761px]:pt-18 max-[761px]:pb-[2.2rem]'>
        <div className='relative z-2 pb-[1.7rem] max-[761px]:min-w-0'>
          <p className='eyebrow mb-[1.35rem] flex flex-wrap items-center gap-[.6rem]'>
            <span className='size-[.48rem] rounded-full bg-[#8db965] shadow-[0_0_0_4px_rgba(141,185,101,.15)]' />{' '}
            CONFIDENCE, FROM SOURCE TO SHELF
          </p>
          <h1 className='m-0 font-[Manrope,sans-serif] text-[clamp(3rem,6vw,5.5rem)] leading-[1.03] font-bold tracking-[-.075em] text-[#182b29] max-[1051px]:text-[clamp(3.2rem,6.5vw,4.7rem)] max-[761px]:text-[clamp(3.15rem,11vw,5rem)]'>
            Know what’s real.
            <br />
            <span className='text-[#789c72]'>Prove what you make.</span>
          </h1>
          <p className='mt-6 mb-7 max-w-132 text-[1.05rem] leading-[1.72] text-[#596966] max-[761px]:max-w-140 max-[761px]:text-[.95rem]'>
            Origin helps companies manage products and batches, create
            verification codes, and give every customer a simple way to check
            authenticity.
          </p>
          <div className='flex flex-wrap items-center gap-[1.3rem] max-[451px]:flex-col max-[451px]:items-start max-[451px]:gap-4'>
            <a
              className='button button-primary min-h-13 px-5 max-[451px]:w-full'
              href='/login'
            >
              Sign in to Origin <span aria-hidden='true'>↗</span>
            </a>
            <a className='text-link' href='#how-it-works'>
              See how it works <span aria-hidden='true'>↓</span>
            </a>
          </div>
          <p className='mt-4 mb-0 text-[.75rem] text-[#78867e]'>
            New company?{' '}
            <Link
              className='font-bold text-brand hover:underline'
              href='/register-company'
            >
              Register your company <span aria-hidden='true'>↗</span>
            </Link>
          </p>
          <div className='mt-[3.8rem] flex items-center gap-[.9rem] text-[.76rem] leading-[1.45] text-[#64736e] max-[761px]:mt-10'>
            <span className='flex pl-1'>
              <i className='ml-[-0.3rem] grid size-[1.8rem] place-items-center rounded-full border-2 border-[#fbfcf9] bg-[#cde2d1] text-[.68rem] font-bold not-italic text-[#285247] first:ml-0'>
                O
              </i>
              <i className='ml-[-0.3rem] grid size-[1.8rem] place-items-center rounded-full border-2 border-[#fbfcf9] bg-[#e7e3ce] text-[.68rem] font-bold not-italic text-[#285247]'>
                ✓
              </i>
              <i className='ml-[-0.3rem] grid size-[1.8rem] place-items-center rounded-full border-2 border-[#fbfcf9] bg-[#dedcf0] text-[.68rem] font-bold not-italic text-[#285247]'>
                ↗
              </i>
            </span>
            <span>
              For the people who make it
              <br />
              and the people who choose it.
            </span>
          </div>
        </div>
        <div
          className='relative isolate grid min-h-136 place-items-center max-[761px]:mt-2 max-[761px]:min-w-0 max-[761px]:min-h-108 max-[451px]:min-h-96'
          aria-label='Illustration of a product verification label'
        >
          <div className='absolute -z-10 aspect-square w-[min(33rem,92%)] rounded-full bg-[radial-gradient(circle,#e5eee3_0%,#edf2e8_47%,rgba(245,248,241,.06)_72%)]' />
          <div className='relative h-104 w-72 rotate-6 rounded-[1.55rem] border border-[rgba(255,255,255,.8)] bg-[linear-gradient(145deg,#f8f6ec,#e9eee1)] p-[1.2rem] shadow-[0_24px_70px_rgba(35,63,54,.17),inset_0_1px_rgba(255,255,255,.9)] max-[761px]:scale-90 max-[761px]:rotate-[4deg] max-[451px]:scale-[.82]'>
            <div className='flex items-center justify-between'>
              <span className='font-[Manrope,sans-serif] text-[1.4rem] font-extrabold tracking-widest text-[#255a49]'>
                o.
              </span>
              <span className='text-[.5rem] tracking-[.13em] text-[#6b776d]'>
                ORIGIN VERIFIED
              </span>
            </div>
            <div className='absolute inset-[5.1rem_3.2rem_3.5rem] flex flex-col items-center drop-shadow-[0_16px_11px_rgba(27,49,41,.16)]'>
              <div className='h-[2.2rem] w-[3.4rem] rounded-[.5rem_.5rem_.2rem_.2rem] bg-[linear-gradient(90deg,#132e27,#315c4d_45%,#173d32)]' />
              <div className='h-[1.1rem] w-[3.55rem] bg-[#2b5448]' />
              <div className='flex h-[14.8rem] w-[9.8rem] flex-col items-center justify-center rounded-[2.2rem_2.2rem_2.8rem_2.8rem] bg-[linear-gradient(90deg,#d3d9c6,#eff0df_25%,#f5f2e3_68%,#ccd5c4)] text-center text-[#315648]'>
                <span className='font-[Manrope,sans-serif] text-[1.65rem] leading-[.97] font-bold tracking-[-.06em]'>
                  FIELD
                  <br />
                  NOTES
                </span>
                <small className='mt-[.9rem] text-[.42rem] leading-normal tracking-widest'>
                  BOTANICAL CARE
                  <br />
                  EST. WITH INTENTION
                </small>
              </div>
            </div>
            <div className='absolute right-[1.35rem] bottom-[1.2rem] left-[1.35rem] flex items-center justify-between text-[.63rem] text-[#66776c]'>
              <span>Scan to verify</span>
              <span className='grid grid-cols-4 gap-[.08rem]'>
                {Array.from({ length: 12 }, (_, index) => (
                  <i
                    key={index}
                    className={`size-[.18rem] ${index % 3 === 2 ? 'bg-transparent' : 'bg-[#3a5146]'}`}
                  />
                ))}
              </span>
            </div>
          </div>
          <div className='absolute top-[21%] right-[2%] flex -rotate-3 items-center gap-[.65rem] rounded-[.9rem] border border-[rgba(255,255,255,.85)] bg-[rgba(255,255,255,.83)] px-[.9rem] py-[.72rem] shadow-[0_12px_35px_rgba(35,63,54,.13)] backdrop-blur-[15px] max-[761px]:top-[16%] max-[761px]:right-0 max-[451px]:right-[-.2rem] max-[451px]:scale-[.86] max-[451px]:-rotate-3 max-[451px]:origin-right [@media(prefers-reduced-transparency:reduce)]:bg-[#fbfcf9] [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none'>
            <span className='grid size-[1.9rem] place-items-center rounded-full bg-[#d9efdf] font-extrabold text-[#286041]'>
              ✓
            </span>
            <div>
              <b className='block text-[.71rem]'>Product verified</b>
              <small className='mt-[.1rem] block text-[.6rem] text-[#6f7a74]'>
                Traceable to its batch
              </small>
            </div>
          </div>
          <span className='absolute right-[8%] bottom-[8%] text-right font-[Manrope,sans-serif] text-[.83rem] leading-[1.55] font-medium text-[#77827a] max-[761px]:right-[1%] max-[761px]:bottom-[2%] max-[451px]:text-[.72rem]'>
            A little more certainty,
            <br />
            right where it matters.
          </span>
        </div>
      </section>
      <div
        className='flex items-center justify-around gap-4 overflow-hidden whitespace-nowrap bg-[#1b4037] px-[max(1.5rem,calc((100%-1200px)/2))] py-5 text-[#e0eadc] max-[761px]:justify-start max-[761px]:gap-5 max-[761px]:px-5 max-[761px]:py-4'
        aria-label='Product verification made clear'
      >
        <span className='text-[.61rem] font-bold tracking-[.15em] max-[761px]:text-[.55rem]'>
          PRODUCTS WITH PROVENANCE
        </span>
        <i className='text-base not-italic text-[#bad298]'>✳</i>
        <span className='text-[.61rem] font-bold tracking-[.15em] max-[761px]:text-[.55rem]'>
          TEAMS WITH CLARITY
        </span>
        <i className='text-base not-italic text-[#bad298]'>✳</i>
        <span className='text-[.61rem] font-bold tracking-[.15em] max-[761px]:text-[.55rem]'>
          CONFIDENCE FOR EVERYONE
        </span>
        <i className='text-base not-italic text-[#bad298]'>✳</i>
        <span className='text-[.61rem] font-bold tracking-[.15em] max-[761px]:text-[.55rem]'>
          PRODUCTS WITH PROVENANCE
        </span>
      </div>
      <section
        className='mx-auto grid max-w-7xl grid-cols-[.8fr_1.3fr] gap-24 px-[clamp(1.3rem,7vw,7rem)] py-28 max-[1051px]:gap-12 max-[761px]:grid-cols-1 max-[761px]:gap-[2.4rem] max-[761px]:px-[1.3rem] max-[761px]:py-[4.6rem]'
        id='how-it-works'
      >
        <div>
          <p className='eyebrow'>A SIMPLE PATH TO TRUST</p>
          <h2 className='m-0 font-[Manrope,sans-serif] text-[clamp(2.5rem,4vw,3.7rem)] leading-[1.1] font-bold tracking-[-.065em] text-[#1a302c] max-[761px]:text-[2.7rem]'>
            From the people
            <br />
            who make it to you.
          </h2>
          <p className='mt-5 max-w-92 text-[.95rem] leading-[1.75] text-foreground-muted'>
            Two sides of the same promise: thoughtful tools for companies, and a
            clear answer for customers.
          </p>
        </div>
        <div className='grid grid-cols-3 items-stretch gap-4 max-[761px]:gap-[.4rem] max-[451px]:grid-cols-1'>
          <article className='relative min-h-72 border-t border-[#d9e3dc] px-4 pt-5 pb-[1.4rem] max-[761px]:px-[.6rem] max-[451px]:min-h-44 max-[451px]:px-0 max-[451px]:py-[.9rem]'>
            <span className='text-[.67rem] tracking-widest text-[#89a391]'>
              01
            </span>
            <span className='mt-8 mb-5 grid size-[2.8rem] place-items-center rounded-[.95rem] bg-[#e9f1e8] text-[1.3rem] text-[#2c5e4d] max-[761px]:mt-5 max-[451px]:mt-[.9rem] max-[451px]:mb-[.8rem]'>
              ▤
            </span>
            <h3 className='m-0 font-[Manrope,sans-serif] text-base font-bold tracking-tight max-[761px]:text-[.9rem]'>
              Organize your products
            </h3>
            <p className='my-[.6rem] text-[.8rem] leading-[1.65] text-foreground-muted max-[761px]:text-[.73rem]'>
              Set up products and batches in a central workspace built for your
              team.
            </p>
            <span className='absolute right-4 bottom-0 left-4 h-0.5 bg-[linear-gradient(90deg,#93b583_22%,transparent_22%)] max-[451px]:right-0 max-[451px]:left-0' />
          </article>
          <article className='relative min-h-72 border-t border-[#d9e3dc] px-4 pt-5 pb-[1.4rem] max-[761px]:px-[.6rem] max-[451px]:min-h-44 max-[451px]:px-0 max-[451px]:py-[.9rem]'>
            <span className='text-[.67rem] tracking-widest text-[#89a391]'>
              02
            </span>
            <span className='mt-8 mb-5 grid size-[2.8rem] place-items-center rounded-[.95rem] bg-[#efeddf] text-[1.3rem] text-[#2c5e4d] max-[761px]:mt-5 max-[451px]:mt-[.9rem] max-[451px]:mb-[.8rem]'>
              ⌗
            </span>
            <h3 className='m-0 font-[Manrope,sans-serif] text-base font-bold tracking-tight max-[761px]:text-[.9rem]'>
              Create verification items
            </h3>
            <p className='my-[.6rem] text-[.8rem] leading-[1.65] text-foreground-muted max-[761px]:text-[.73rem]'>
              Generate traceable codes for a batch and prepare a secure print
              export.
            </p>
            <span className='absolute right-4 bottom-0 left-4 h-0.5 bg-[linear-gradient(90deg,#93b583_22%,transparent_22%)] max-[451px]:right-0 max-[451px]:left-0' />
          </article>
          <article className='relative min-h-72 border-t border-[#d9e3dc] px-4 pt-5 pb-[1.4rem] max-[761px]:px-[.6rem] max-[451px]:min-h-44 max-[451px]:px-0 max-[451px]:py-[.9rem]'>
            <span className='text-[.67rem] tracking-widest text-[#89a391]'>
              03
            </span>
            <span className='mt-8 mb-5 grid size-[2.8rem] place-items-center rounded-[.95rem] bg-[#eae8f3] text-[1.3rem] text-[#2c5e4d] max-[761px]:mt-5 max-[451px]:mt-[.9rem] max-[451px]:mb-[.8rem]'>
              ✓
            </span>
            <h3 className='m-0 font-[Manrope,sans-serif] text-base font-bold tracking-tight max-[761px]:text-[.9rem]'>
              Check with confidence
            </h3>
            <p className='my-[.6rem] text-[.8rem] leading-[1.65] text-foreground-muted max-[761px]:text-[.73rem]'>
              Customers enter a code on the public verification page and see its
              status.
            </p>
            <span className='absolute right-4 bottom-0 left-4 h-0.5 bg-[linear-gradient(90deg,#93b583_22%,transparent_22%)] max-[451px]:right-0 max-[451px]:left-0' />
          </article>
        </div>
      </section>
      <section
        className='bg-[#f1f5ee] px-[clamp(1.3rem,7vw,7rem)] pt-24 pb-28 max-[761px]:px-[1.2rem] max-[761px]:py-18'
        id='features'
      >
        <div className='mx-auto max-w-7xl text-center'>
          <p className='eyebrow'>MADE FOR THE WHOLE JOURNEY</p>
          <h2 className='m-0 font-[Manrope,sans-serif] text-[clamp(2.5rem,4vw,3.7rem)] leading-[1.1] font-bold tracking-[-.065em] text-[#1a302c] max-[761px]:text-[2.7rem]'>
            Less guesswork.
            <br />
            <span className='text-[#789c72]'>More good decisions.</span>
          </h2>
        </div>
        <div className='mx-auto mt-[3.6rem] grid max-w-7xl grid-cols-4 border-t border-b border-[#d9e3d8] max-[761px]:mt-10 max-[761px]:grid-cols-2'>
          {features.map((feature) => (
            <article
              key={feature.number}
              className={`relative min-h-52 border-r border-[#d9e3d8] px-[1.35rem] py-6 first:border-l max-[761px]:min-h-50 max-[761px]:border-b max-[761px]:p-4 max-[761px]:nth-3:border-l max-[451px]:min-h-54 max-[451px]:p-[.8rem]`}
            >
              <span className='text-[.68rem] font-bold tracking-widest text-[#7c9d83]'>
                {feature.number}
              </span>
              <h3 className='mt-[1.65rem] mb-2 font-[Manrope,sans-serif] text-[1.03rem] font-bold tracking-[-.03em] max-[761px]:mt-[1.1rem] max-[761px]:text-[.95rem] max-[451px]:text-[.85rem]'>
                {feature.title}
              </h3>
              <p className='m-0 text-[.8rem] leading-[1.65] text-[#65726d] max-[761px]:text-[.75rem] max-[451px]:text-[.7rem]'>
                {feature.text}
              </p>
              <i
                className='absolute right-5 bottom-[1.1rem] text-[#688f74] not-italic'
                aria-hidden='true'
              >
                ↗
              </i>
            </article>
          ))}
        </div>
        <div className='mx-auto mt-22 grid max-w-225 grid-cols-[3.5rem_1fr] gap-[1.4rem] rounded-[1.2rem] border border-[#dce5dd] bg-[rgba(255,255,255,.62)] p-[2.2rem] max-[761px]:mt-12 max-[761px]:grid-cols-1 max-[761px]:p-[1.3rem]'>
          <div className='grid size-12 place-items-center rounded-2xl bg-[#e4efe3] text-[1.4rem] text-[#27604c]'>
            ◈
          </div>
          <div>
            <p className='eyebrow'>BUILT AROUND ACCOUNTABILITY</p>
            <h3 className='m-0 font-[Manrope,sans-serif] text-[1.45rem] font-bold tracking-[-.04em] max-[761px]:text-[1.3rem]'>
              Trust should be transparent.
            </h3>
            <p className='mt-3 mb-0 max-w-180 text-[.84rem] leading-[1.7] text-[#65716c]'>
              Verification results reflect the information and policies
              available to the platform. Company roles help teams work with
              appropriate access, while verification activity provides a
              traceable record. No claim is made that a result replaces a
              company’s own quality or safety checks.
            </p>
          </div>
        </div>
      </section>
      <section className='relative isolate flex flex-col items-center overflow-hidden bg-[#173d34] px-6 py-24 text-center text-[#f4f8ef] max-[761px]:py-[4.8rem]'>
        <span className='absolute -z-10 top-76 left-36 size-116 rounded-full border border-[rgba(202,225,199,.11)]' />
        <span className='absolute -z-10 right-36 bottom-88 size-152 rounded-full border border-[rgba(202,225,199,.11)]' />
        <p className='eyebrow text-[#b8d5b3]'>A BETTER WAY TO KNOW</p>
        <h2 className='mt-[.2rem] mb-4 font-[Manrope,sans-serif] text-[clamp(2.4rem,5vw,4rem)] leading-[1.08] font-bold tracking-[-.06em]'>
          Bring your product story
          <br />a little closer.
        </h2>
        <p className='mb-6 max-w-124 text-[.93rem] leading-[1.7] text-[#c5d3c9]'>
          Origin is for the companies protecting what they make—and the
          customers who want to know.
        </p>
        <a className='button button-light' href='/login'>
          Sign in to Origin <span aria-hidden='true'>↗</span>
        </a>
      </section>
      <footer className='mx-auto grid max-w-7xl grid-cols-2 items-center gap-x-8 gap-y-[.7rem] px-[clamp(1.3rem,7vw,7rem)] py-10 max-[761px]:grid-cols-1 max-[761px]:px-5 max-[761px]:py-[1.8rem]'>
        <Brand />
        <p className='m-0 text-[.78rem] text-[#6f7c74] max-[761px]:text-[.72rem]'>
          Making product authenticity easier to understand.
        </p>
        <nav
          className='col-span-full flex gap-[1.6rem] border-t border-b border-line py-[1.15rem] text-[.78rem] text-[#54635e] max-[761px]:flex-wrap max-[761px]:gap-x-5 max-[761px]:gap-y-3'
          aria-label='Footer navigation'
        >
          <a className='hover:text-brand-hover' href='#how-it-works'>
            How it works
          </a>
          <a className='hover:text-brand-hover' href='#features'>
            Platform
          </a>
          <Link className='hover:text-brand-hover' href='/register-company'>
            Register company
          </Link>
          <Link className='hover:text-brand-hover' href='/login'>
            Sign in
          </Link>
          <Link className='hover:text-brand-hover' href='/verify'>
            Verify a product
          </Link>
        </nav>
        <small className='col-span-full text-[.69rem] text-[#818d85]'>
          © {new Date().getFullYear()} Origin. Product information is provided
          by participating companies.
        </small>
      </footer>
    </main>
  );
}
