'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiRequest } from '@/lib/api';
import { errorMessage } from '@/lib/http/errors';
import {
  forgotPassword,
  resendVerification,
  resetPassword,
  verifyEmail,
} from '@/features/auth/api';
import { Brand, Button, Field, Notice, SelectField } from '@/components/ui';

type Flow =
  | 'verify-email'
  | 'resend-verification'
  | 'forgot-password'
  | 'reset-password'
  | 'accept-invitation';

const flowCopy: Record<
  Flow,
  {
    title: string;
    description: string;
    endpoint: string;
    fields: {
      name: string;
      label: string;
      type?: string;
      required?: boolean;
    }[];
    success: string;
  }
> = {
  'verify-email': {
    title: 'Verify your email',
    description:
      'Enter the verification token from your email to activate your account.',
    endpoint: '/auth/verify-email',
    fields: [{ name: 'token', label: 'Verification token' }],
    success: 'Your email has been verified. You can now sign in.',
  },
  'resend-verification': {
    title: 'Resend verification',
    description:
      'We’ll send verification instructions if an account needs them.',
    endpoint: '/auth/resend-verification',
    fields: [{ name: 'email', label: 'Email address', type: 'email' }],
    success:
      'If the account can receive another message, verification instructions have been sent.',
  },
  'forgot-password': {
    title: 'Reset your password',
    description:
      'Enter your account email and we’ll send password reset instructions if it exists.',
    endpoint: '/auth/forgot-password',
    fields: [{ name: 'email', label: 'Email address', type: 'email' }],
    success:
      'If an account exists for that email, password reset instructions have been sent.',
  },
  'reset-password': {
    title: 'Choose a new password',
    description:
      'Use the reset token from your email and choose a new password.',
    endpoint: '/auth/reset-password',
    fields: [
      { name: 'token', label: 'Reset token' },
      { name: 'password', label: 'New password', type: 'password' },
    ],
    success: 'Your password has been updated. You can sign in with it now.',
  },
  'accept-invitation': {
    title: 'Accept your invitation',
    description: 'Enter the invitation token you received from your company.',
    endpoint: '/invitations/accept',
    fields: [{ name: 'token', label: 'Invitation token' }],
    success: 'Invitation accepted. Sign in to open your company workspace.',
  },
};

function AuthTailwindShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className='min-h-screen bg-[radial-gradient(ellipse_at_50%_20%,#edf3eb_0,#f8faf6_38%,#fbfcf9_75%)]'>
      <header className='flex items-center justify-between px-[clamp(1.25rem,6vw,5rem)] py-6 max-[760px]:px-[1.1rem] max-[760px]:py-[1.2rem]'>
        <Brand />
        <Link
          className='text-[.81rem] font-semibold text-foreground-muted hover:text-brand-hover'
          href='/login'
        >
          Sign in{' '}
          <span className='text-[#588575]' aria-hidden='true'>
            ↗
          </span>
        </Link>
      </header>
      <section className='mx-auto mt-12 mb-6 w-[calc(100%-2rem)] max-w-md rounded-[1.3rem] border border-border bg-white/90 p-[2.3rem_2.35rem] shadow-[0_24px_80px_rgba(45,70,55,.07)] max-[760px]:mt-8 max-[760px]:p-[1.65rem_1.35rem]'>
        <div className='mb-[1.6rem] grid size-[2.8rem] place-items-center rounded-[.9rem] bg-brand font-[Manrope,sans-serif] text-[2.1rem] leading-none font-extrabold tracking-widest text-brand-mark-foreground'>
          o.
        </div>
        <p className='mt-0 mb-[.65rem] text-[.68rem] leading-[1.4] font-bold tracking-[.14em] text-eyebrow'>
          ACCOUNT SUPPORT
        </p>
        <h1 className='m-0 font-[Manrope,sans-serif] text-[2rem] leading-[1.16] font-bold tracking-[-.055em] max-[450px]:text-[1.7rem]'>
          {title}
        </h1>
        <p className='mt-[.65rem] mb-[1.4rem] text-[.87rem] leading-[1.65] text-foreground-muted'>
          {description}
        </p>
        {children}
        <div className='my-[1.5rem_1rem] flex items-center gap-3 text-[.7rem] text-[#8b9690] before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border'>
          <span>Need another way?</span>
        </div>
        <Link
          className='mt-1 mr-[.8rem] inline-block text-[.75rem] font-bold text-brand hover:text-brand-hover'
          href='/resend-verification'
        >
          Email verification
        </Link>
        <Link
          className='mt-1 mr-[.8rem] inline-block text-[.75rem] font-bold text-brand hover:text-brand-hover'
          href='/forgot-password'
        >
          Password reset
        </Link>
      </section>
      <footer className='mx-auto my-6 flex items-center justify-center gap-[.65rem] text-[.7rem] text-[#87918a] max-[450px]:text-[.65rem]'>
        <span>Origin account support</span>
        <span>·</span>
        <Link className='text-[#60766a] hover:text-brand-hover' href='/'>
          Home
        </Link>
      </footer>
    </main>
  );
}

export function AuthFlow({
  flow,
  initialToken = '',
}: {
  flow: Flow;
  initialToken?: string;
}) {
  const copy = flowCopy[flow];
  const [values, setValues] = useState<Record<string, string>>({
    token: initialToken,
  });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setFieldErrors({});
    setBusy(true);
    try {
      if (flow === 'verify-email') {
        await verifyEmail({ token: values.token });
      } else if (flow === 'resend-verification') {
        await resendVerification({ email: values.email });
      } else if (flow === 'forgot-password') {
        await forgotPassword({ email: values.email });
      } else if (flow === 'reset-password') {
        await resetPassword({ token: values.token, password: values.password });
      } else {
        await apiRequest(copy.endpoint, {
          method: 'POST',
          body: JSON.stringify(values),
        });
      }
      setSuccess(copy.success);
      setValues((current) =>
        Object.fromEntries(Object.keys(current).map((key) => [key, ''])),
      );
      if (
        flow === 'verify-email' ||
        flow === 'reset-password' ||
        flow === 'accept-invitation'
      ) {
        window.setTimeout(() => router.push('/login'), 1200);
      }
    } catch (reason) {
      setError(errorMessage(reason));
      if (reason && typeof reason === 'object' && 'fieldErrors' in reason) {
        const fields =
          (reason as { fieldErrors?: Record<string, string | string[]> })
            .fieldErrors || {};
        setFieldErrors(
          Object.fromEntries(
            Object.entries(fields).map(([key, value]) => [
              key,
              Array.isArray(value) ? value.join(', ') : value,
            ]),
          ),
        );
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthTailwindShell title={copy.title} description={copy.description}>
      {error && <Notice kind='error'>{error}</Notice>}
      {success && <Notice kind='success'>{success}</Notice>}
      <form className='flex flex-col gap-4' onSubmit={submit}>
        {copy.fields.map((field) => (
          <Field
            key={field.name}
            label={field.label}
            type={field.type || 'text'}
            required={field.required !== false}
            autoComplete={
              field.name === 'password' ? 'new-password' : undefined
            }
            value={values[field.name] || ''}
            onChange={(event) =>
              setValues({ ...values, [field.name]: event.target.value })
            }
            error={fieldErrors[field.name]}
          />
        ))}
        <Button className='mt-[.2rem] w-full' type='submit' disabled={busy}>
          {busy ? 'Please wait…' : 'Continue'} <span aria-hidden='true'>↗</span>
        </Button>
      </form>
    </AuthTailwindShell>
  );
}

export function ProfileSummary({
  user,
}: {
  user: {
    firstName: string;
    middleName?: string | null;
    lastName: string;
    email: string;
  };
}) {
  return (
    <div className='profile-summary'>
      <div className='profile-avatar'>
        {user.firstName.slice(0, 1)}
        {user.lastName.slice(0, 1)}
      </div>
      <div>
        <h2>
          {[user.firstName, user.middleName, user.lastName]
            .filter(Boolean)
            .join(' ')}
        </h2>
        <p>{user.email}</p>
        <small>Account access is managed by your organization.</small>
      </div>
    </div>
  );
}

export function RoleSelect({
  value,
  onChange,
  roles,
}: {
  value: string;
  onChange: (value: string) => void;
  roles: string[];
}) {
  return (
    <SelectField
      label='Role'
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {roles.map((role) => (
        <option value={role} key={role}>
          {role.replaceAll('_', ' ')}
        </option>
      ))}
    </SelectField>
  );
}
