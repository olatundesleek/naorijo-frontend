'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { setUnauthorizedHandler } from '@/lib/api';
import { ApiError, errorMessage } from '@/lib/http/errors';
import {
  clearAuthenticatedQueryState,
  useLoginMutation,
  useLogoutMutation,
  useSessionQuery,
} from '@/features/auth/queries';
import {
  getActiveCompanyMemberships,
  getActivePlatformMembership,
} from '@/features/auth/normalize';
import { displayFullName } from '@/features/auth/normalize';
import type { CurrentUser } from '@/features/auth/types';

export type {
  CurrentUser,
  Membership,
  PlatformMembership,
} from '@/features/auth/types';

type AuthContextValue = {
  user: CurrentUser | null;
  loading: boolean;
  authError: string;
  refresh: () => Promise<CurrentUser | null>;
  login: (email: string, password: string) => Promise<CurrentUser>;
  logout: (all?: boolean) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider');
  return value;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const sessionQuery = useSessionQuery();
  const loginMutation = useLoginMutation();
  const logoutMutation = useLogoutMutation();
  const refetchSession = sessionQuery.refetch;
  const loginAsync = loginMutation.mutateAsync;
  const logoutAsync = logoutMutation.mutateAsync;
  const user = sessionQuery.data ?? null;
  const loading = sessionQuery.isPending;
  const authError = sessionQuery.error ? errorMessage(sessionQuery.error) : '';

  const refresh = useCallback(async () => {
    const result = await refetchSession();
    if (result.error) throw result.error;
    return result.data ?? null;
  }, [refetchSession]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      void clearAuthenticatedQueryState(queryClient);
      if (
        typeof window !== 'undefined' &&
        !window.location.pathname.startsWith('/login')
      ) {
        router.replace('/login?expired=1');
      }
    });
    return () => setUnauthorizedHandler(null);
  }, [queryClient, router]);

  const login = useCallback(
    (email: string, password: string) => loginAsync({ email, password }),
    [loginAsync],
  );

  const logout = useCallback(
    async (all = false) => {
      try {
        await logoutAsync({ all });
        router.replace('/login');
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          await clearAuthenticatedQueryState(queryClient);
          router.replace('/login?expired=1');
        }
        throw error;
      }
    },
    [logoutAsync, queryClient, router],
  );

  const value = useMemo(
    () => ({ user, loading, authError, refresh, login, logout }),
    [user, loading, authError, refresh, login, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function userName(user: CurrentUser) {
  return displayFullName(user);
}

export function getCompanyMemberships(user: CurrentUser | null) {
  return getActiveCompanyMemberships(user);
}

export function getPlatformMembership(user: CurrentUser | null) {
  return getActivePlatformMembership(user);
}
