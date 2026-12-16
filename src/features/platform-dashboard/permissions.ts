export type PlatformRole =
  | 'SUPER_ADMIN'
  | 'PLATFORM_ADMIN'
  | 'PLATFORM_SUPPORT'
  | 'PLATFORM_VIEWER';

const platformAccess: Record<PlatformRole, string[]> = {
  SUPER_ADMIN: [
    'overview',
    'members',
    'companies',
    'audit-logs',
    'plans',
    'onboard',
  ],
  PLATFORM_ADMIN: [
    'overview',
    'members',
    'companies',
    'audit-logs',
    'plans',
    'onboard',
  ],
  PLATFORM_SUPPORT: ['overview', 'companies', 'audit-logs'],
  PLATFORM_VIEWER: ['overview', 'members', 'companies', 'audit-logs', 'plans'],
};

export function canAccessPlatformSection(
  role: string | undefined,
  section: string,
) {
  return Boolean(
    role && platformAccess[role as PlatformRole]?.includes(section),
  );
}

export function assignablePlatformRoles(
  role: string | undefined,
): PlatformRole[] {
  if (role === 'SUPER_ADMIN')
    return [
      'SUPER_ADMIN',
      'PLATFORM_ADMIN',
      'PLATFORM_SUPPORT',
      'PLATFORM_VIEWER',
    ];
  if (role === 'PLATFORM_ADMIN') return ['PLATFORM_SUPPORT', 'PLATFORM_VIEWER'];
  return [];
}
