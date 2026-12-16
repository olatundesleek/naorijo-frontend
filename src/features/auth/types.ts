export type Membership = {
  id?: string;
  companyId?: string;
  company?: {
    id?: string;
    name?: string;
    companyName?: string;
    status?: string;
  };
  role: string;
  status?: string;
};

export type PlatformMembership = { role: string; status?: string };

export type CurrentUser = {
  id?: string;
  email: string;
  firstName: string;
  middleName?: string | null;
  lastName: string;
  companyMemberships?: Membership[];
  memberships?: Membership[];
  platformMembership?: PlatformMembership | null;
  platformMember?: PlatformMembership | null;
};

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

export type LoginCredentials = { email: string; password: string };
export type VerifyEmailPayload = { token: string };
export type ResendVerificationPayload = { email: string };
export type ForgotPasswordPayload = { email: string };
export type ResetPasswordPayload = { token: string; password: string };
