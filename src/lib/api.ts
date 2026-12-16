import { getCsrfToken } from './http/csrf';
import { ApiError, type ApiFailure } from './http/errors';
import { apiBaseUrl } from '@/lib/http/config';

export { clearCsrfToken, getCsrfToken, setCsrfToken } from './http/csrf';
export { apiBaseUrl } from '@/lib/http/config';
export { ApiError, errorMessage, type ApiFailure } from './http/errors';
export { collectionFrom, unwrapData } from '@/lib/http/envelope';

let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  const headers = new Headers(options.headers);
  if (options.body && !headers.has('Content-Type'))
    headers.set('Content-Type', 'application/json');
  const csrfToken = getCsrfToken();
  if (csrfToken && !['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
    headers.set('X-CSRF-Token', csrfToken);
  }

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl()}${path}`, {
      ...options,
      method,
      headers,
      credentials: 'include',
      cache: 'no-store',
    });
  } catch {
    throw new ApiError(0, {
      message:
        'We couldn’t reach the service. Check your connection and try again.',
    });
  }

  const raw = await response.text();
  let body: unknown = null;
  if (raw) {
    try {
      body = JSON.parse(raw);
    } catch {
      body = { message: 'The service returned an unexpected response.' };
    }
  }

  if (!response.ok) {
    if (response.status === 401 && path !== '/auth/me') unauthorizedHandler?.();
    const failure =
      body && typeof body === 'object' ? (body as ApiFailure) : {};
    if (response.status === 403) {
      failure.message = 'You don’t have permission to do that.';
    }
    throw new ApiError(response.status, failure);
  }

  return body as T;
}

export async function apiDownload(
  path: string,
  method: 'POST' | 'GET' = 'POST',
  extraHeaders?: HeadersInit,
) {
  const headers = new Headers(extraHeaders);
  const csrfToken = getCsrfToken();
  if (csrfToken && method !== 'GET') headers.set('X-CSRF-Token', csrfToken);
  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl()}${path}`, {
      method,
      headers,
      credentials: 'include',
      cache: 'no-store',
    });
  } catch {
    throw new ApiError(0, {
      message:
        'We couldn’t reach the service. Check your connection and try again.',
    });
  }
  if (!response.ok) {
    if (response.status === 401) unauthorizedHandler?.();
    let failure: ApiFailure = {};
    try {
      failure = (await response.json()) as ApiFailure;
    } catch {
      // Binary error responses do not necessarily contain JSON.
    }
    throw new ApiError(response.status, failure);
  }
  const disposition = response.headers.get('content-disposition') || '';
  const filename =
    disposition
      .match(/filename\*?=(?:UTF-8''|")?([^";]+)/i)?.[1]
      ?.replaceAll('"', '') || 'origin-print-export';
  return { blob: await response.blob(), filename };
}
