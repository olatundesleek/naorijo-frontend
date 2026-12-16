import { AxiosHeaders, type AxiosAdapter } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from '../api';
import { httpClient } from './client';
import { clearCsrfToken, getCsrfToken, setCsrfToken } from './csrf';

describe('shared CSRF token manager', () => {
  let fetchHeaders: Headers[];

  beforeEach(() => {
    fetchHeaders = [];
    clearCsrfToken();
    vi.stubGlobal('window', {});
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
        fetchHeaders.push(new Headers(init?.headers));
        return new Response(null, { status: 204 });
      }),
    );
  });

  afterEach(() => {
    clearCsrfToken();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('sets, reads, and clears the in-memory token', () => {
    setCsrfToken('csrf-one');
    expect(getCsrfToken()).toBe('csrf-one');

    clearCsrfToken();
    expect(getCsrfToken()).toBeNull();
  });

  it('shares and updates the token across Fetch and Axios requests', async () => {
    setCsrfToken('csrf-one');
    await apiRequest('/fetch-mutation', { method: 'POST' });
    const firstAxiosHeader = await axiosHeader('POST');

    setCsrfToken('csrf-two');
    await apiRequest('/fetch-mutation', { method: 'POST' });
    const secondAxiosHeader = await axiosHeader('POST');

    expect(fetchHeaders.map((headers) => headers.get('X-CSRF-Token'))).toEqual([
      'csrf-one',
      'csrf-two',
    ]);
    expect(firstAxiosHeader).toBe('csrf-one');
    expect(secondAxiosHeader).toBe('csrf-two');
  });

  it('omits the token from GET, HEAD, and OPTIONS requests', async () => {
    setCsrfToken('csrf-safe-test');

    for (const method of ['GET', 'HEAD', 'OPTIONS'] as const) {
      await apiRequest('/fetch-safe', { method });
      expect(await axiosHeader(method)).toBeUndefined();
    }

    expect(fetchHeaders.map((headers) => headers.has('X-CSRF-Token'))).toEqual([
      false,
      false,
      false,
    ]);
  });

  it('omits the header for mutations when the token is absent or empty', async () => {
    await apiRequest('/fetch-mutation', { method: 'POST' });
    expect(await axiosHeader('POST')).toBeUndefined();

    setCsrfToken('');
    await apiRequest('/fetch-mutation', { method: 'POST' });
    expect(await axiosHeader('POST')).toBeUndefined();

    expect(fetchHeaders.every((headers) => !headers.has('X-CSRF-Token'))).toBe(
      true,
    );
  });
});

async function axiosHeader(method: string) {
  let header: unknown;
  const adapter: AxiosAdapter = async (config) => {
    header = config.headers.get('X-CSRF-Token');
    return {
      data: null,
      status: 204,
      statusText: 'No Content',
      headers: new AxiosHeaders(),
      config,
      request: {},
    };
  };

  await httpClient.request({ url: '/axios-request', method, adapter });
  return header;
}
