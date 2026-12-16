import type { DashboardNavigationGroup } from '@/features/dashboard/navigation-types';

import {
  LuCreditCard,
  LuDownload,
  LuLayers,
  LuLayoutDashboard,
  LuMail,
  LuPackage,
  LuShieldCheck,
  LuUsers,
} from 'react-icons/lu';

const basePath = '/workspace';

export const companyNavigation: DashboardNavigationGroup[] = [
  {
    label: 'Workspace',
    items: [{ label: 'Overview', href: basePath, icon: LuLayoutDashboard }],
  },
  {
    label: 'Product operations',
    items: [
      { label: 'Products', href: `${basePath}/products`, icon: LuPackage },
      { label: 'Batches', href: `${basePath}/batches`, icon: LuLayers },
      { label: 'Items', href: `${basePath}/items`, icon: LuShieldCheck },
      { label: 'Exports', href: `${basePath}/exports`, icon: LuDownload },
    ],
  },
  {
    label: 'People',
    items: [
      { label: 'Members', href: `${basePath}/members`, icon: LuUsers },
      { label: 'Invitations', href: `${basePath}/invitations`, icon: LuMail },
    ],
  },
  {
    label: 'Configuration',
    items: [
      {
        label: 'Company policy',
        href: `${basePath}/company-policy`,
        icon: LuShieldCheck,
      },
      {
        label: 'Product policy',
        href: `${basePath}/product-policy`,
        icon: LuPackage,
      },
      { label: 'Billing', href: `${basePath}/billing`, icon: LuCreditCard },
    ],
  },
];
