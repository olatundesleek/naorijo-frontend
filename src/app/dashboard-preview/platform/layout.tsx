import { DashboardShell } from '@/features/dashboard-preview/components/dashboard-shell';

export default function PlatformPreviewLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DashboardShell identity='platform'>{children}</DashboardShell>;
}
