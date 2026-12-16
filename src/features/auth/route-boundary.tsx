'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loading } from '@/components/ui';
import { useAuth } from '@/providers/auth-provider';
import {
  companyRouteDestination,
  platformRouteDestination,
} from './route-access';

export function AuthRouteBoundary({
  kind,
  children,
}: {
  kind: 'company' | 'platform';
  children: ReactNode;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading } = useAuth();
  const companyId = kind === 'company' ? searchParams.get('company') || '' : '';
  const destination =
    kind === 'company'
      ? companyRouteDestination(user, companyId)
      : platformRouteDestination(user);

  useEffect(() => {
    if (!loading && destination) router.replace(destination);
  }, [destination, loading, router]);

  if (loading || destination) {
    return (
      <main className='auth-page'>
        <Loading label='Opening your workspace' />
      </main>
    );
  }
  return children;
}
