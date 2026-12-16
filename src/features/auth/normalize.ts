import type {
  AuthResponse,
  CurrentUser,
  LoginResponse,
  Membership,
  PlatformMembership,
} from './types';

export function unwrapAuthEnvelope<T>(value: unknown): T {
  if (value && typeof value === 'object' && 'data' in value) {
    return (value as { data: T }).data;
  }
  return value as T;
}

export function csrfTokenFromResponse(value: unknown): string | undefined {
  const response = unwrapAuthEnvelope<unknown>(value);
  if (!isRecord(response) || typeof response.csrfToken !== 'string') {
    return undefined;
  }
  return response.csrfToken || undefined;
}

export function normalizeAuthUser<
  TUser extends object,
  TMembership,
  TPlatformMembership,
>(
  response: AuthResponse<TUser, TMembership, TPlatformMembership>,
): TUser & {
  memberships?: TMembership[];
  companyMemberships?: TMembership[];
  platformMembership?: TPlatformMembership | null;
  platformMember?: TPlatformMembership | null;
} {
  const nestedUser = 'user' in response ? response.user : undefined;
  const user = nestedUser || (response as TUser);
  const userFields = { ...user } as TUser & { csrfToken?: unknown };
  delete userFields.csrfToken;

  return {
    ...userFields,
    ...('memberships' in response && response.memberships !== undefined
      ? { memberships: response.memberships }
      : {}),
    ...('companyMemberships' in response &&
    response.companyMemberships !== undefined
      ? { companyMemberships: response.companyMemberships }
      : {}),
    ...('platformMembership' in response &&
    response.platformMembership !== undefined
      ? { platformMembership: response.platformMembership }
      : {}),
    ...('platformMember' in response && response.platformMember !== undefined
      ? { platformMember: response.platformMember }
      : {}),
  };
}

export function normalizeLoginUser<
  TMembership,
  TPlatformMembership,
  TUser extends object,
>(
  response: LoginResponse<TUser, TMembership, TPlatformMembership>,
):
  | (TUser & {
      memberships?: TMembership[];
      companyMemberships?: TMembership[];
      platformMembership?: TPlatformMembership | null;
      platformMember?: TPlatformMembership | null;
    })
  | undefined {
  if (!response.user) return undefined;
  return normalizeAuthUser(response);
}

export function getActiveCompanyMemberships(user: CurrentUser | null) {
  return (user?.companyMemberships || user?.memberships || []).filter(
    (membership) => !membership.status || membership.status === 'ACTIVE',
  );
}

export function getActivePlatformMembership(user: CurrentUser | null) {
  const membership = user?.platformMembership || user?.platformMember;
  return membership && (!membership.status || membership.status === 'ACTIVE')
    ? membership
    : null;
}

export function displayFullName(user: {
  firstName?: string;
  middleName?: string | null;
  lastName?: string;
}) {
  return [user.firstName, user.middleName, user.lastName]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(' ');
}

export function companyIdFromMembership(membership?: Membership) {
  return membership?.companyId || membership?.company?.id || '';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

export type { PlatformMembership };
