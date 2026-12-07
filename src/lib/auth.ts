type MembershipFields<TMembership, TPlatformMembership> = {
  memberships?: TMembership[];
  companyMemberships?: TMembership[];
  platformMembership?: TPlatformMembership | null;
  platformMember?: TPlatformMembership | null;
};

export type LoginResponse<TUser, TMembership, TPlatformMembership> = {
  csrfToken?: string;
  user?: TUser;
} & MembershipFields<TMembership, TPlatformMembership>;

export type AuthResponse<TUser, TMembership, TPlatformMembership> =
  | LoginResponse<TUser, TMembership, TPlatformMembership>
  | (TUser &
      MembershipFields<TMembership, TPlatformMembership> & {
        csrfToken?: string;
      });

export function normalizeAuthUser<
  TUser extends object,
  TMembership,
  TPlatformMembership,
>(
  response: AuthResponse<TUser, TMembership, TPlatformMembership>,
): TUser & MembershipFields<TMembership, TPlatformMembership> {
  const nestedUser = 'user' in response ? response.user : undefined;
  const user = nestedUser || (response as TUser);
  return {
    ...user,
    ...(response.memberships !== undefined
      ? { memberships: response.memberships }
      : {}),
    ...(response.companyMemberships !== undefined
      ? { companyMemberships: response.companyMemberships }
      : {}),
    ...(response.platformMembership !== undefined
      ? { platformMembership: response.platformMembership }
      : {}),
    ...(response.platformMember !== undefined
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
): (TUser & MembershipFields<TMembership, TPlatformMembership>) | undefined {
  if (!response.user) return undefined;
  return normalizeAuthUser(response);
}
