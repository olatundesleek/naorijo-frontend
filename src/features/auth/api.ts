import axios from 'axios';
import { ApiError } from '@/lib/http/errors';
import { httpClient } from '@/lib/http/client';
import { clearCsrfToken, setCsrfToken } from '@/lib/http/csrf';
import {
  csrfTokenFromResponse,
  normalizeAuthUser,
  normalizeLoginUser,
  unwrapAuthEnvelope,
} from './normalize';
import type {
  AuthResponse,
  CurrentUser,
  ForgotPasswordPayload,
  LoginCredentials,
  LoginResponse,
  Membership,
  PlatformMembership,
  ResendVerificationPayload,
  ResetPasswordPayload,
  VerifyEmailPayload,
} from './types';

export async function getSession(
  signal?: AbortSignal,
): Promise<CurrentUser | null> {
  try {
    const response = await httpClient.get<unknown>('/auth/me', { signal });
    const csrfToken = csrfTokenFromResponse(response.data);
    const session = unwrapAuthEnvelope<
      AuthResponse<CurrentUser, Membership, PlatformMembership>
    >(response.data);
    if (csrfToken) setCsrfToken(csrfToken);
    return normalizeAuthUser(session);
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    if (error instanceof ApiError && error.status === 401) {
      clearCsrfToken();
      return null;
    }
    throw error;
  }
}

export async function login(
  credentials: LoginCredentials,
  signal?: AbortSignal,
): Promise<CurrentUser> {
  const response = await httpClient.post<unknown>(
    '/auth/login',
    { email: credentials.email, password: credentials.password },
    { signal },
  );
  const csrfToken = csrfTokenFromResponse(response.data);
  const result = unwrapAuthEnvelope<
    LoginResponse<CurrentUser, Membership, PlatformMembership>
  >(response.data);
  if (csrfToken) setCsrfToken(csrfToken);

  const user = normalizeLoginUser(result);
  if (user) return user;

  const currentUser = await getSession(signal);
  if (!currentUser)
    throw new Error('The signed-in account could not be loaded.');
  return currentUser;
}

export async function logout(all = false, signal?: AbortSignal): Promise<void> {
  await httpClient.post(all ? '/auth/logout-all' : '/auth/logout', undefined, {
    signal,
  });
}

export async function verifyEmail(
  payload: VerifyEmailPayload,
  signal?: AbortSignal,
) {
  await httpClient.post('/auth/verify-email', payload, { signal });
}

export async function resendVerification(
  payload: ResendVerificationPayload,
  signal?: AbortSignal,
) {
  await httpClient.post('/auth/resend-verification', payload, { signal });
}

export async function forgotPassword(
  payload: ForgotPasswordPayload,
  signal?: AbortSignal,
) {
  await httpClient.post('/auth/forgot-password', payload, { signal });
}

export async function resetPassword(
  payload: ResetPasswordPayload,
  signal?: AbortSignal,
) {
  await httpClient.post('/auth/reset-password', payload, { signal });
}
