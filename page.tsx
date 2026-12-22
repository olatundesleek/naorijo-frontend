import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiPackage, FiPrinter, FiUsers } from "react-icons/fi";
import VerificationJourney from "@/components/marketing/VerificationJourney";
import { ButtonLink, Container, Logo } from "@/components/marketing/ui";

export const metadata: Metadata = {
  title: "NAORIJO: check that a product is genuine",
  description:
    "NAORIJO helps businesses organize product verification and gives customers a simple way to check the products they buy.",
  openGraph: {
    title: "NAORIJO: check that a product is genuine",
    description:
      "Product verification for businesses and the customers who buy from them.",
    type: "website",
  },
};

// TODO: confirm these routes against the app. /verify is known from the audit.
const REGISTER_HREF = "/register";
const VERIFY_HREF = "/verify";
const LOGIN_HREF = "/login";

const h2 =
  "max-w-[22ch] text-balance text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl";
const h3 = "mb-2 text-xl font-semibold leading-snug";

const businessPoints = [
  {
    icon: FiPackage,
    title: "Organize",
    text: "Products, batches and verification items, kept in one structure your whole team can follow.",
  },
  {
    icon: FiUsers,
    title: "Control",
    text: "Company and product verification policies, plus members, invitations and role-based access for your team.",
  },
  {
    icon: FiPrinter,
    title: "Prepare",
    text: "Print exports for verification, ready when production needs them.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <Container className="flex min-h-16 items-center gap-8">
          <Link href="/" aria-label="NAORIJO home">
            <Logo />
          </Link>
          <nav aria-label="Primary" className="hidden gap-6 text-[0.95rem] md:flex">
            <a href="#how" className="hover:underline hover:underline-offset-4">How it works</a>
            <a href="#businesses" className="hover:underline hover:underline-offset-4">For businesses</a>
            <a href="#customers" className="hover:underline hover:underline-offset-4">For customers</a>
          </nav>
          <div className="ml-auto flex items-center gap-5">
            <Link href={VERIFY_HREF} className="text-[0.95rem] font-semibold hover:underline hover:underline-offset-4">
              Verify a product
            </Link>
            <ButtonLink href={REGISTER_HREF} className="hidden px-4 py-2 text-[0.92rem] sm:inline-flex">
              Register your company
            </ButtonLink>
          </div>
        </Container>
      </header>

      <main>
        {/* Hero */}
        <section className="py-14 md:py-24">
          <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tighter md:text-7xl">
                Is it genuine? Let customers check.
              </h1>
              <p className="mt-6 max-w-[52ch] text-xl text-foreground-muted">
                Counterfeits can look just like the real thing. NAORIJO helps
                businesses organize product verification, and gives the people
                who buy their products a simple way to check.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={REGISTER_HREF}>Register your company</ButtonLink>
                <ButtonLink href={VERIFY_HREF} variant="outline">
                  Verify a product
                </ButtonLink>
              </div>
              <p className="mt-4 text-sm text-foreground-muted">
                Run a business? Register. Bought a product? Verify it.
              </p>
            </div>
            <VerificationJourney />
          </Container>
        </section>

        {/* Problem */}
        <section className="bg-[var(--green-dark)] py-16 text-white md:py-24" aria-labelledby="problem">
          <Container>
            <h2 id="problem" className={h2}>
              A fake doesn&rsquo;t announce itself.
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-0">
              <div className="md:pr-14">
                <h3 className={h3}>If you buy the product</h3>
                <p className="text-white/75">
                  Packaging and branding can be copied. Looking at a product
                  often isn&rsquo;t enough to know whether it&rsquo;s the
                  genuine one, and you usually find out only after something
                  goes wrong.
                </p>
              </div>
              <div className="md:border-l md:border-white/20 md:pl-14">
                <h3 className={h3}>If you make or sell the product</h3>
                <p className="text-white/75">
                  Copies can circulate without your approval, and customers who
                  receive one may blame your brand. Without a structured way to
                  manage verification, there&rsquo;s little you can offer them.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* How it works */}
        <section id="how" className="py-16 md:py-24" aria-labelledby="how-h">
          <Container>
            <h2 id="how-h" className={h2}>
              How NAORIJO works
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
              {[
                ["Organize your products", "Add your products, group them into batches, and manage the verification items that belong to each one."],
                ["Prepare verification", "Set verification policies for your company and for individual products, and prepare the print exports your team needs."],
                ["Customers check", "A customer opens the verification page, enters the code for their product, and sees a clear result."],
              ].map(([title, text], i) => (
                <li key={title} className="border-t-2 border-foreground pt-5">
                  <span aria-hidden="true" className="mb-3 block text-5xl font-semibold leading-none text-brand">
                    {i + 1}
                  </span>
                  <h3 className={h3}>{title}</h3>
                  <p className="max-w-[36ch] text-foreground-muted">{text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Businesses */}
        <section id="businesses" className="border-y border-border bg-surface py-16 md:py-24" aria-labelledby="biz-h">
          <Container>
            <h2 id="biz-h" className={h2}>
              For businesses: one place to run verification
            </h2>
            <p className="mt-5 max-w-[46ch] text-xl text-foreground-muted">
              Your team works in a company workspace built around your
              products, not around a spreadsheet of codes.
            </p>
            <dl className="my-10 border-b border-border">
              {businessPoints.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="grid gap-3 border-t border-border py-7 md:grid-cols-[1fr_2fr] md:items-baseline md:gap-12"
                >
                  <dt className="flex items-center gap-3 text-2xl font-semibold">
                    <span className="grid size-10 place-items-center rounded-full bg-brand-soft text-brand">
                      <Icon aria-hidden="true" />
                    </span>
                    {title}
                  </dt>
                  <dd className="max-w-[52ch] text-foreground-muted">{text}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href={REGISTER_HREF}>
              Register your company <FiArrowRight aria-hidden="true" />
            </ButtonLink>
          </Container>
        </section>

        {/* Customers */}
        <section id="customers" className="py-16 md:py-24" aria-labelledby="cust-h">
          <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
            <div>
              <h2 id="cust-h" className={h2}>
                For customers: check before you trust
              </h2>
              <p className="mb-8 mt-5 max-w-[46ch] text-xl text-foreground-muted">
                Enter the verification code for your product and see the result.
                Checking a product doesn&rsquo;t involve a company workspace or
                any technical setup.
              </p>
              <ButtonLink href={VERIFY_HREF}>
                Verify a product <FiArrowRight aria-hidden="true" />
              </ButtonLink>
            </div>
            {/* Static illustration. Match labels to the real result states. */}
            <div aria-hidden="true" className="grid gap-3 rounded-3xl bg-platform-accent/60 p-5 sm:p-7">
              <div className="flex items-center justify-between rounded-xl border-2 border-foreground bg-surface py-2 pl-3 pr-2 font-mono">
                NJ-7F3K-92QX
                <span className="rounded-lg bg-brand px-3 py-1.5 font-sans text-sm font-semibold text-white">Check</span>
              </div>
              <div className="grid rounded-xl border border-notice-success-border bg-notice-success-background p-3 text-sm text-notice-success-text">
                <strong className="text-base">Verification confirmed</strong>
                This product checks out.
              </div>
              <div className="grid rounded-xl border border-notice-warning-border bg-notice-warning-background p-3 text-sm text-notice-warning-text">
                <strong className="text-base">Could not be confirmed</strong>
                Check the code and try again, or contact the seller.
              </div>
              <p className="text-sm text-foreground-muted">Illustration with sample data.</p>
            </div>
          </Container>
        </section>

        {/* Trust */}
        <section className="border-y border-border bg-surface py-16 md:py-24" aria-labelledby="trust-h">
          <Container>
            <h2 id="trust-h" className={h2}>
              What we&rsquo;re careful about
            </h2>
            <div className="mt-10 grid gap-9 md:grid-cols-3 md:gap-12">
              {[
                ["Plain results", "Every check ends in a stated result. \u201cCould not be confirmed\u201d means exactly that. It isn\u2019t a verdict that a product is fake."],
                ["Team access you control", "Invite members to your company workspace and manage who can do what with roles."],
                ["Honest scope", "NAORIJO helps you organize and offer verification. It doesn\u2019t make counterfeiting impossible, and we won\u2019t claim it does."],
              ].map(([title, text]) => (
                <div key={title} className="border-t-2 border-foreground pt-4">
                  <h3 className={h3}>{title}</h3>
                  <p className="max-w-[38ch] text-foreground-muted">{text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Closing CTA */}
        <section className="bg-brand py-16 text-white md:py-24" aria-labelledby="cta-h">
          <Container>
            <h2 id="cta-h" className={`${h2} max-w-[18ch]`}>
              Give your customers a way to check.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={REGISTER_HREF} variant="accent">
                Register your company
              </ButtonLink>
              <ButtonLink href={VERIFY_HREF} variant="ghost">
                Verify a product
              </ButtonLink>
            </div>
          </Container>
        </section>
      </main>

      <footer className="py-8 text-sm text-foreground-muted">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Footer" className="flex gap-6">
            <Link href={VERIFY_HREF} className="hover:underline hover:underline-offset-4">Verify a product</Link>
            <Link href={REGISTER_HREF} className="hover:underline hover:underline-offset-4">Register</Link>
            <Link href={LOGIN_HREF} className="hover:underline hover:underline-offset-4">Sign in</Link>
          </nav>
          <span>&copy; {new Date().getFullYear()} NAORIJO</span>
        </Container>
      </footer>
    </div>
  );
}
