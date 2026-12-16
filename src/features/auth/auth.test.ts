import {
  AxiosError,
  AxiosHeaders,
  CanceledError,
  type AxiosAdapter,
} from 'axios';
import { QueryClient, QueryObserver } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ApiError } from '@/lib/http/errors';
import { clearCsrfToken, getCsrfToken, setCsrfToken } from '@/lib/http/csrf';
import { httpClient } from '@/lib/http/client';
import type {
  ResendVerificationPayload,
  ResetPasswordPayload,
  VerifyEmailPayload,
} from './types';
import {
  companyIdFromMembership,
  csrfTokenFromResponse,
  getActiveCompanyMemberships,
  getActivePlatformMembership,
  normalizeAuthUser,
  normalizeLoginUser,
} from './normalize';
import {
  forgotPassword,
  getSession,
  login,
  logout,
  resendVerification,
  resetPassword,
  verifyEmail,
} from './api';
import {
  companyRouteDestination,
  platformRouteDestination,
} from './route-access';
import {
  authQueryKeys,
  clearAuthenticatedQueryState,
  loginMutationOptions,
  logoutMutationOptions,
  sessionQueryOptions,
} from './queries';

beforeEach(() => {
  clearCsrfToken();
});

afterEach(() => {
  clearCsrfToken();
});

describe('auth response normalization', () => {
  it('normalizes nested and flat session responses without exposing CSRF data', () => {
    const nested = normalizeAuthUser({
      user: { id: 'nested', email: 'nested@example.com' },
      memberships: [{ role: 'ADMIN' }],
      platformMember: { role: 'SUPER_ADMIN' },
      csrfToken: 'secret',
    });
    const flat = normalizeAuthUser({
      id: 'flat',
      email: 'flat@example.com',
      memberships: [{ role: 'EDITOR' }],
      platformMembership: null,
      csrfToken: 'secret',
    });

    expect(nested).toMatchObject({
      id: 'nested',
      memberships: [{ role: 'ADMIN' }],
      platformMember: { role: 'SUPER_ADMIN' },
    });
    expect(flat).toMatchObject({
      id: 'flat',
      memberships: [{ role: 'EDITOR' }],
      platformMembership: null,
    });
    expect(nested).not.toHaveProperty('csrfToken');
    expect(flat).not.toHaveProperty('csrfToken');
  });

  it('preserves both membership aliases and explicit empty or null values', () => {
    const user = normalizeAuthUser({
      user: { id: 'user' },
      memberships: [],
      companyMemberships: [{ role: 'ADMIN' }],
      platformMembership: null,
      platformMember: { role: 'PLATFORM_SUPPORT' },
    });

    expect(user).toMatchObject({
      memberships: [],
      companyMemberships: [{ role: 'ADMIN' }],
      platformMembership: null,
      platformMember: { role: 'PLATFORM_SUPPORT' },
    });
  });

  it('extracts CSRF tokens from supported response envelopes', () => {
    expect(csrfTokenFromResponse({ csrfToken: 'flat-token' })).toBe(
      'flat-token',
    );
    expect(
      csrfTokenFromResponse({ data: { csrfToken: 'wrapped-token' } }),
    ).toBe('wrapped-token');
    expect(
      csrfTokenFromResponse({ data: { user: { id: 'user' } } }),
    ).toBeUndefined();
  });

  it('filters inactive memberships and resolves company IDs from either location', () => {
    const companies = getActiveCompanyMemberships({
      email: 'user@example.com',
      firstName: 'Test',
      lastName: 'User',
      memberships: [
        { role: 'ADMIN', companyId: 'company-direct' },
        {
          role: 'EDITOR',
          status: 'INACTIVE',
          company: { id: 'company-inactive' },
        },
      ],
    });

    expect(companies).toHaveLength(1);
    expect(companyIdFromMembership(companies[0])).toBe('company-direct');
    expect(
      companyIdFromMembership({
        role: 'ADMIN',
        company: { id: 'company-nested' },
      }),
    ).toBe('company-nested');
    expect(
      getActivePlatformMembership({
        email: 'user@example.com',
        firstName: 'Test',
        lastName: 'User',
        platformMembership: { role: 'PLATFORM_ADMIN', status: 'INACTIVE' },
      }),
    ).toBeNull();
  });

  it('uses companyMemberships when that alias is present', () => {
    expect(
      getActiveCompanyMemberships({
        email: 'user@example.com',
        firstName: 'Test',
        lastName: 'User',
        companyMemberships: [
          { role: 'ADMIN', status: 'ACTIVE' },
          { role: 'EDITOR', status: 'INACTIVE' },
        ],
      }),
    ).toMatchObject([{ role: 'ADMIN' }]);
  });

  it('normalizes login users and requests fallback when a user is absent', () => {
    expect(
      normalizeLoginUser({ user: { id: 'login-user' }, csrfToken: 'secret' }),
    ).toMatchObject({ id: 'login-user' });
    expect(normalizeLoginUser({ memberships: [] })).toBeUndefined();
  });
});

describe('auth API services', () => {
  it('loads a flat session, stores its CSRF token, and keeps token out of user data', async () => {
    setAdapter((config) =>
      Promise.resolve(
        response(config, {
          id: 'session-user',
          email: 'session@example.com',
          firstName: 'Session',
          lastName: 'User',
          memberships: [],
          csrfToken: 'session-token',
        }),
      ),
    );

    const user = await getSession();

    expect(user).toMatchObject({ id: 'session-user', memberships: [] });
    expect(user).not.toHaveProperty('csrfToken');
    expect(getCsrfToken()).toBe('session-token');
  });

  it('treats a session 401 as unauthenticated and clears CSRF', async () => {
    setCsrfToken('csrf-before-401');
    setAdapter((config) => rejectResponse(config, 401, { message: 'Expired' }));

    expect(await getSession()).toBeNull();
    expect(getCsrfToken()).toBeNull();
  });

  it('propagates a session 503 and preserves CSRF', async () => {
    setCsrfToken('csrf-before-503');
    setAdapter((config) =>
      rejectResponse(config, 503, { message: 'Unavailable' }),
    );

    await expect(getSession()).rejects.toMatchObject({ status: 503 });
    expect(getCsrfToken()).toBe('csrf-before-503');
  });

  it('propagates a network failure and preserves CSRF', async () => {
    setCsrfToken('csrf-before-network-error');
    setAdapter((config) => {
      throw new AxiosError('Network Error', 'ERR_NETWORK', config);
    });

    await expect(getSession()).rejects.toMatchObject({
      name: 'ApiError',
      status: 0,
    });
    expect(getCsrfToken()).toBe('csrf-before-network-error');
  });

  it('passes query cancellation through Axios without converting it to unauthenticated', async () => {
    setCsrfToken('csrf-before-cancel');
    const controller = new AbortController();
    let receivedSignal: AbortSignal | undefined;
    setAdapter(
      (config) =>
        new Promise((_, reject) => {
          receivedSignal = config.signal as AbortSignal;
          receivedSignal.addEventListener('abort', () => {
            reject(new CanceledError('canceled', config));
          });
          controller.abort();
        }),
    );

    await expect(getSession(controller.signal)).rejects.toMatchObject({
      code: 'ERR_CANCELED',
    });
    expect(receivedSignal).toBe(controller.signal);
    expect(getCsrfToken()).toBe('csrf-before-cancel');
  });

  it('uses the login response user and stores its CSRF token', async () => {
    let requestBody: unknown;
    setAdapter((config) => {
      requestBody = config.data;
      return Promise.resolve(
        response(config, {
          user: { id: 'login-user', email: 'login@example.com' },
          memberships: [],
          csrfToken: 'login-token',
        }),
      );
    });

    const user = await login({ email: 'login@example.com', password: 'pass' });

    expect(requestBody).toBe(
      JSON.stringify({ email: 'login@example.com', password: 'pass' }),
    );
    expect(user).toMatchObject({ id: 'login-user', memberships: [] });
    expect(user).not.toHaveProperty('csrfToken');
    expect(getCsrfToken()).toBe('login-token');
  });

  it('falls back to /auth/me when login has no nested user', async () => {
    const paths: string[] = [];
    setAdapter((config) => {
      paths.push(config.url || '');
      return Promise.resolve(
        response(
          config,
          config.url === '/auth/login'
            ? { csrfToken: 'login-token' }
            : { user: { id: 'session-user', email: 'session@example.com' } },
        ),
      );
    });

    const user = await login({ email: 'login@example.com', password: 'pass' });

    expect(paths).toEqual(['/auth/login', '/auth/me']);
    expect(user).toMatchObject({ id: 'session-user' });
    expect(getCsrfToken()).toBe('login-token');
  });

  it('seeds the session query after a successful login mutation', async () => {
    setAdapter((config) =>
      Promise.resolve(
        response(config, {
          user: { id: 'login-user', email: 'login@example.com' },
        }),
      ),
    );
    const queryClient = new QueryClient();
    const mutation = queryClient
      .getMutationCache()
      .build(queryClient, loginMutationOptions(queryClient));

    const user = await mutation.execute({
      email: 'login@example.com',
      password: 'pass',
    });

    expect(queryClient.getQueryData(authQueryKeys.session)).toEqual(user);
    expect(queryClient.getQueryData(authQueryKeys.session)).not.toHaveProperty(
      'csrfToken',
    );
    queryClient.clear();
  });

  it('propagates login failures without making a session fallback request', async () => {
    const paths: string[] = [];
    setAdapter((config) => {
      paths.push(config.url || '');
      return rejectResponse(config, 401, { message: 'Invalid credentials' });
    });

    await expect(
      login({ email: 'login@example.com', password: 'wrong' }),
    ).rejects.toBeInstanceOf(ApiError);
    expect(paths).toEqual(['/auth/login']);
  });
});

describe('auth support flow services', () => {
  const successCases = [
    {
      name: 'email verification',
      endpoint: '/auth/verify-email',
      payload: { token: 'verify-token' },
      operation: (payload: unknown) =>
        verifyEmail(payload as VerifyEmailPayload),
    },
    {
      name: 'resend verification',
      endpoint: '/auth/resend-verification',
      payload: { email: 'person@example.com' },
      operation: (payload: unknown) =>
        resendVerification(payload as ResendVerificationPayload),
    },
    {
      name: 'forgot password',
      endpoint: '/auth/forgot-password',
      payload: { email: 'person@example.com' },
      operation: (payload: unknown) =>
        forgotPassword(payload as { email: string }),
    },
    {
      name: 'reset password',
      endpoint: '/auth/reset-password',
      payload: { token: 'reset-token', password: 'new-password' },
      operation: (payload: unknown) =>
        resetPassword(payload as ResetPasswordPayload),
    },
  ] as const;

  for (const testCase of successCases) {
    it(`posts ${testCase.name} to ${testCase.endpoint} with the existing payload`, async () => {
      let requestUrl = '';
      let requestBody: unknown;
      setAdapter((config) => {
        requestUrl = config.url || '';
        requestBody = config.data;
        return Promise.resolve(response(config, {}));
      });

      await testCase.operation(testCase.payload);

      expect(requestUrl).toBe(testCase.endpoint);
      expect(requestBody).toBe(JSON.stringify(testCase.payload));
    });
  }

  for (const testCase of successCases) {
    it(`propagates normalized failures for ${testCase.name}`, async () => {
      setAdapter((config) =>
        rejectResponse(config, 422, {
          message: 'Invalid support request',
          code: 'VALIDATION_ERROR',
          details: { token: ['Invalid'] },
        }),
      );

      await expect(testCase.operation(testCase.payload)).rejects.toMatchObject({
        name: 'ApiError',
        status: 422,
        code: 'VALIDATION_ERROR',
        fieldErrors: { token: ['Invalid'] },
      });
    });
  }
});

describe('authenticated route access', () => {
  it('routes unauthenticated and workspace-less company visits safely', () => {
    expect(companyRouteDestination(null, '')).toBe('/login');
    expect(
      companyRouteDestination(
        {
          email: 'none@example.com',
          firstName: 'No',
          lastName: 'Workspace',
        },
        '',
      ),
    ).toBe('/choose-workspace');
  });

  it('defaults to the first valid company and rejects wrong company IDs', () => {
    const user = {
      email: 'member@example.com',
      firstName: 'Member',
      lastName: 'User',
      memberships: [{ role: 'ADMIN', companyId: 'company-1' }],
    };
    expect(companyRouteDestination(user, '')).toBe(
      '/workspace?company=company-1',
    );
    expect(companyRouteDestination(user, 'company-1')).toBeNull();
    expect(companyRouteDestination(user, 'company-2')).toBe(
      '/choose-workspace',
    );
  });

  it('allows platform members and redirects wrong or missing platform access', () => {
    expect(
      platformRouteDestination({
        email: 'platform@example.com',
        firstName: 'Platform',
        lastName: 'User',
        platformMembership: { role: 'SUPER_ADMIN' },
      }),
    ).toBeNull();

    expect(
      platformRouteDestination({
        email: 'company@example.com',
        firstName: 'Company',
        lastName: 'User',
        memberships: [{ role: 'EDITOR', companyId: 'company-2' }],
      }),
    ).toBe('/workspace?company=company-2');

    expect(platformRouteDestination(null)).toBe('/login');
  });
});

describe('auth query and logout behavior', () => {
  it('has explicit session query behavior and returns 401 sessions as null', async () => {
    const options = sessionQueryOptions();
    expect(options.queryKey).toEqual(authQueryKeys.session);
    expect(options.retry).toBe(false);
    expect(options.refetchOnMount).toBe('always');
    expect(options.refetchOnWindowFocus).toBe(false);
    expect(options.refetchOnReconnect).toBe(false);

    setAdapter((config) => rejectResponse(config, 401, {}));
    const queryClient = new QueryClient();
    await expect(queryClient.fetchQuery(options)).resolves.toBeNull();
    queryClient.clear();
  });

  it('clears CSRF and cached user data only after successful logout', async () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(authQueryKeys.session, { id: 'user-1' });
    queryClient.setQueryData(['company', 'private'], { records: [1] });
    const observer = new QueryObserver(queryClient, {
      queryKey: authQueryKeys.session,
      queryFn: async () => null,
    });
    const unsubscribe = observer.subscribe(() => {});
    await clearAuthenticatedQueryState(queryClient);
    expect(queryClient.getQueryData(authQueryKeys.session)).toBeNull();
    expect(observer.getCurrentResult().data).toBeNull();
    expect(queryClient.getQueryData(['company', 'private'])).toBeUndefined();
    unsubscribe();

    queryClient.setQueryData(authQueryKeys.session, { id: 'user-1' });
    queryClient.setQueryData(['company', 'private'], { records: [1] });
    setCsrfToken('csrf-cleared-on-success');
    setAdapter((config) => Promise.resolve(response(config, {})));
    const mutation = queryClient
      .getMutationCache()
      .build(queryClient, logoutMutationOptions(queryClient));
    await mutation.execute({ all: true });

    expect(queryClient.getQueryData(authQueryKeys.session)).toBeNull();
    expect(queryClient.getQueryData(['company', 'private'])).toBeUndefined();
    expect(getCsrfToken()).toBeNull();
    queryClient.clear();
  });

  it('preserves the separate logout endpoint paths', async () => {
    const paths: string[] = [];
    setAdapter((config) => {
      paths.push(config.url || '');
      return Promise.resolve(response(config, {}));
    });

    await logout(false);
    await logout(true);

    expect(paths).toEqual(['/auth/logout', '/auth/logout-all']);
  });

  it('matches the existing expired-session behavior for a logout 401', async () => {
    const queryClient = new QueryClient();
    const user = { id: 'user-1' };
    queryClient.setQueryData(authQueryKeys.session, user);
    setCsrfToken('csrf-before-logout-401');
    setAdapter((config) => rejectResponse(config, 401, {}));
    const mutation = queryClient
      .getMutationCache()
      .build(queryClient, logoutMutationOptions(queryClient));

    await expect(mutation.execute({ all: false })).rejects.toMatchObject({
      status: 401,
    });

    // AuthProvider's existing 401 catch performs the expired-session cleanup
    // and redirects to /login?expired=1.
    await clearAuthenticatedQueryState(queryClient);
    expect(queryClient.getQueryData(authQueryKeys.session)).toBeNull();
    expect(getCsrfToken()).toBeNull();
    queryClient.clear();
  });

  it('preserves cached auth state and CSRF when logout fails', async () => {
    const queryClient = new QueryClient();
    const user = { id: 'user-1' };
    queryClient.setQueryData(authQueryKeys.session, user);
    setCsrfToken('csrf-stays');
    setAdapter((config) => rejectResponse(config, 503, {}));
    const mutation = queryClient
      .getMutationCache()
      .build(queryClient, logoutMutationOptions(queryClient));

    await expect(mutation.execute({ all: false })).rejects.toMatchObject({
      status: 503,
    });
    expect(queryClient.getQueryData(authQueryKeys.session)).toEqual(user);
    expect(getCsrfToken()).toBe('csrf-stays');
    queryClient.clear();
  });
});

function setAdapter(adapter: AxiosAdapter) {
  httpClient.defaults.adapter = adapter;
}

function response(config: Parameters<AxiosAdapter>[0], data: unknown) {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: new AxiosHeaders(),
    config,
    request: {},
  };
}

function rejectResponse(
  config: Parameters<AxiosAdapter>[0],
  status: number,
  data: unknown,
): never {
  throw new AxiosError(
    'Request failed',
    'ERR_BAD_REQUEST',
    config,
    {},
    {
      ...response(config, data),
      status,
    },
  );
}
