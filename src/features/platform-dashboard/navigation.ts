import type { DashboardNavigationGroup } from '@/features/dashboard/navigation-types';
import {
  LuBuilding2,
  LuClipboardList,
  LuLayoutDashboard,
  LuScrollText,
  LuTags,
  LuUsers,
} from 'react-icons/lu';

const basePath = '/platform';

export const platformNavigation: DashboardNavigationGroup[] = [
  {
    label: 'Administration',
    items: [{ label: 'Overview', href: basePath, icon: LuLayoutDashboard }],
  },
  {
    label: 'Directory',
    items: [
      { label: 'Companies', href: `${basePath}/companies`, icon: LuBuilding2 },
      { label: 'Members', href: `${basePath}/members`, icon: LuUsers },
    ],
  },
  {
    label: 'Governance',
    items: [
      {
        label: 'Audit logs',
        href: `${basePath}/audit-logs`,
        icon: LuScrollText,
      },
      { label: 'Plans', href: `${basePath}/plans`, icon: LuTags },
      {
        label: 'Onboarding',
        href: `${basePath}/onboarding`,
        icon: LuClipboardList,
      },
    ],
  },
];
