import {
  AxiosError,
  AxiosHeaders,
  CanceledError,
  type AxiosAdapter,
} from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type * as HttpModule from './client';
import { ApiError } from './errors';

describe('HTTP client', () => {
  let http: typeof HttpModule;

  beforeEach(async () => {
    vi.resetModules();
    vi.stubEnv('NEXT_PUBLIC_API_BASE_URL', '/api/custom/');
    vi.stubGlobal('window', {});
    http = await import('./client');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('uses the configured base URL and includes credentials', async () => {
    let requestConfig: Parameters<AxiosAdapter>[0] | undefined;
    http.httpClient.defaults.adapter = async (config) => {
      requestConfig = config;
      return response(config, { ok: true });
    };

    await http.httpClient.get('/items');

    expect(http.httpClient.defaults.baseURL).toBe('/api/custom');
    expect(requestConfig?.baseURL).toBe('/api/custom');
    expect(requestConfig?.withCredentials).toBe(true);
  });

  it('adds the in-memory CSRF token to mutation methods only', async () => {
    const requestHeaders: string[] = [];
    http.httpClient.defaults.adapter = async (config) => {
      requestHeaders.push(String(config.headers.get('X-CSRF-Token') || ''));
      return response(config, {});
    };
    http.setCsrfToken('csrf-in-memory');

    await http.httpClient.post('/items', { name: 'One' });
    await http.httpClient.put('/items/1', {});
    await http.httpClient.get('/items');
    await http.httpClient.options('/items');

    expect(requestHeaders).toEqual([
      'csrf-in-memory',
      'csrf-in-memory',
      '',
      '',
    ]);
  });

  it('clears the CSRF token', async () => {
    let requestHeader = '';
    http.httpClient.defaults.adapter = async (config) => {
      requestHeader = String(config.headers.get('X-CSRF-Token') || '');
      return response(config, {});
    };
    http.setCsrfToken('csrf-in-memory');
    http.clearCsrfToken();

    await http.httpClient.post('/items', {});

    expect(requestHeader).toBe('');
  });

  it('normalizes HTTP errors and leaves JSON response data wrapped', async () => {
    http.httpClient.defaults.adapter = async (config) =>
      rejectResponse(config, {
        status: 422,
        data: {
          message: 'Invalid item',
          code: 'INVALID',
          details: { name: ['Required'] },
        },
      });

    await expect(http.httpClient.post('/items', {})).rejects.toMatchObject({
      name: 'ApiError',
      status: 422,
      message: 'Invalid item',
      code: 'INVALID',
      fieldErrors: { name: ['Required'] },
    });

    http.httpClient.defaults.adapter = async (config) =>
      response(config, { data: [1] });
    const result = await http.httpClient.get('/items');
    expect(result.data).toEqual({ data: [1] });
  });

  it('normalizes network errors but preserves Axios cancellation', async () => {
    http.httpClient.defaults.adapter = async (config) => {
      throw new AxiosError('Network Error', 'ERR_NETWORK', config);
    };
    const networkError = await http.httpClient
      .get('/items')
      .catch((error: unknown) => error);
    expect(networkError).toMatchObject({ name: 'ApiError', status: 0 });
    expect((networkError as Error).message).toBe(
      'We couldn’t reach the service. Check your connection and try again.',
    );

    http.httpClient.defaults.adapter = async (config) => {
      throw new CanceledError('canceled', config);
    };
    await expect(http.httpClient.get('/items')).rejects.toMatchObject({
      code: 'ERR_CANCELED',
    });
    await expect(http.httpClient.get('/items')).rejects.not.toBeInstanceOf(
      ApiError,
    );
  });

  it('downloads a blob and handles filenames safely', async () => {
    http.httpClient.defaults.adapter = async (config) =>
      response(config, new Blob(['export']), {
        'content-disposition': "attachment; filename*=UTF-8''report%20one.csv",
      });

    const result = await http.downloadFile('/exports', 'POST');
    expect(result.filename).toBe('report one.csv');
    expect(result.blob).toBeInstanceOf(Blob);

    http.httpClient.defaults.adapter = async (config) =>
      response(config, new Blob(['export']));
    await expect(http.downloadFile('/exports')).resolves.toMatchObject({
      filename: 'origin-print-export',
    });
  });

  it('normalizes JSON error bodies returned for a binary download', async () => {
    http.httpClient.defaults.adapter = async (config) =>
      rejectResponse(config, {
        status: 400,
        data: new Blob(
          [
            JSON.stringify({
              message: 'Export unavailable',
              code: 'EXPORT_FAILED',
            }),
          ],
          {
            type: 'application/json',
          },
        ),
      });

    await expect(http.downloadFile('/exports', 'POST')).rejects.toMatchObject({
      status: 400,
      message: 'Export unavailable',
      code: 'EXPORT_FAILED',
    });
  });
});

function response(
  config: Parameters<AxiosAdapter>[0],
  data: unknown,
  headers: Record<string, string> = {},
) {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: new AxiosHeaders(headers),
    config,
    request: {},
  };
}

function rejectResponse(
  config: Parameters<AxiosAdapter>[0],
  input: { status: number; data: unknown },
): never {
  const rejected = new AxiosError(
    'Request failed',
    'ERR_BAD_REQUEST',
    config,
    {},
    {
      ...response(config, input.data),
      status: input.status,
    },
  );
  throw rejected;
}
