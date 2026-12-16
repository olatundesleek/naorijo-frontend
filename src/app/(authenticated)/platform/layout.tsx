'use client';

import { Suspense } from 'react';
import { DashboardShell } from '@/features/dashboard/components/dashboard-shell';
import { AuthRouteBoundary } from '@/features/auth/route-boundary';

export default function PlatformLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense fallback={<main className='auth-page'>Loading workspace…</main>}>
      <AuthRouteBoundary kind='platform'>
        <DashboardShell identity='platform'>{children}</DashboardShell>
      </AuthRouteBoundary>
    </Suspense>
  );
}
