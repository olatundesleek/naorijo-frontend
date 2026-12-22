import { CompanyOverviewPage } from '@/features/company-dashboard/pages/overview';

export default async function WorkspaceOverviewPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const company = params.company;
  const companyId = Array.isArray(company)
    ? (company[0] ?? '')
    : (company ?? '');

  return <CompanyOverviewPage companyId={companyId} />;
}
