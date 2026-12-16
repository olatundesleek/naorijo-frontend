import {
  getActiveCompanyMemberships,
  getActivePlatformMembership,
} from './normalize';
import type { CurrentUser } from './types';

export function companyRouteDestination(
  user: CurrentUser | null,
  companyId: string,
) {
  if (!user) return '/login';
  const companies = getActiveCompanyMemberships(user);
  if (!companies.length) {
    return getActivePlatformMembership(user)
      ? '/platform'
      : '/choose-workspace';
  }
  const ids = companies
    .map((membership) => membership.companyId || membership.company?.id)
    .filter((id): id is string => Boolean(id));
  if (!companyId) {
    return ids[0]
      ? `/workspace?company=${encodeURIComponent(ids[0])}`
      : '/choose-workspace';
  }
  return ids.includes(companyId) ? null : '/choose-workspace';
}

export function platformRouteDestination(user: CurrentUser | null) {
  if (!user) return '/login';
  if (getActivePlatformMembership(user)) return null;
  const companies = getActiveCompanyMemberships(user);
  if (companies.length) {
    const companyId = companies
      .map((membership) => membership.companyId || membership.company?.id)
      .find((id): id is string => Boolean(id));
    return companyId
      ? `/workspace?company=${encodeURIComponent(companyId)}`
      : '/choose-workspace';
  }
  return '/choose-workspace';
}
