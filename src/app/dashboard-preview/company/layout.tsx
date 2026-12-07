import { DashboardShell } from '@/features/dashboard-preview/components/dashboard-shell';

export default function CompanyPreviewLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DashboardShell identity='company'>{children}</DashboardShell>;
}
