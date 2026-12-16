'use client';

import {
  QueryClient,
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { clearCsrfToken } from '@/lib/http/csrf';
import { getSession, login, logout } from './api';
import type { LoginCredentials } from './types';

export const authQueryKeys = {
  session: ['auth', 'session'] as const,
};

export function sessionQueryOptions() {
  return queryOptions({
    queryKey: authQueryKeys.session,
    queryFn: ({ signal }) => getSession(signal),
    staleTime: 0,
    gcTime: 5 * 60_000,
    retry: false,
    refetchOnMount: 'always' as const,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

export function useSessionQuery() {
  return useQuery(sessionQueryOptions());
}

export function useLoginMutation() {
  const queryClient = useQueryClient();
  return useMutation(loginMutationOptions(queryClient));
}

export function loginMutationOptions(queryClient: QueryClient) {
  return {
    mutationFn: (credentials: LoginCredentials) => login(credentials),
    onSuccess: (user: Awaited<ReturnType<typeof login>>) => {
      queryClient.setQueryData(authQueryKeys.session, user);
    },
  };
}

export async function clearAuthenticatedQueryState(queryClient: QueryClient) {
  clearCsrfToken();
  await queryClient.cancelQueries();
  const sessionQuery = queryClient.getQueryCache().find({
    queryKey: authQueryKeys.session,
    exact: true,
  });
  for (const query of queryClient.getQueryCache().getAll()) {
    if (query === sessionQuery) continue;
    query.setState({
      ...query.state,
      data: undefined,
      dataUpdatedAt: 0,
      error: null,
      status: 'pending',
    });
  }
  queryClient.removeQueries({
    predicate: (query) => query !== sessionQuery,
  });
  queryClient.setQueryData(authQueryKeys.session, null);
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();
  return useMutation(logoutMutationOptions(queryClient));
}

export function logoutMutationOptions(queryClient: QueryClient) {
  return {
    mutationFn: ({ all = false }: { all?: boolean }) => logout(all),
    onSuccess: async () => {
      await clearAuthenticatedQueryState(queryClient);
    },
  };
}
