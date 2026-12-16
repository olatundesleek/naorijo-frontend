import type { IconType } from 'react-icons';

export type DashboardNavigationItem = {
  label: string;
  href: string;
  icon: IconType;
};

export type DashboardNavigationGroup = {
  label: string;
  items: DashboardNavigationItem[];
};
