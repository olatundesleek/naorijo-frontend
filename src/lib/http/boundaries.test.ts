import { AxiosError, AxiosHeaders, type AxiosAdapter } from 'axios';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiBaseUrl } from './config';
import { collectionFrom, unwrapData } from './envelope';
import { ApiError, normalizeAxiosError } from './errors';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('shared HTTP infrastructure boundaries', () => {
  it('configures the API base URL independently of the legacy Fetch module', () => {
    vi.stubEnv('NEXT_PUBLIC_API_BASE_URL', '/api/custom/');
    expect(apiBaseUrl()).toBe('/api/custom');
  });

  it('unwraps response envelopes and collections independently of Fetch', () => {
    expect(unwrapData({ data: { id: 'one' } })).toEqual({ id: 'one' });
    expect(
      collectionFrom({ data: { items: [{ id: 'one' }, 'ignored'] } }),
    ).toEqual([{ id: 'one' }]);
  });

  it('normalizes Axios HTTP and network errors through shared HTTP types', async () => {
    const config = {} as Parameters<AxiosAdapter>[0];
    const response = {
      data: {
        message: 'Invalid request',
        code: 'VALIDATION_ERROR',
        details: { name: ['Required'] },
      },
      status: 422,
      statusText: 'Unprocessable Entity',
      headers: new AxiosHeaders(),
      config,
      request: {},
    };
    const axiosError = new AxiosError(
      'Request failed',
      'ERR_BAD_REQUEST',
      config,
      {},
      response,
    );

    const normalized = await normalizeAxiosError(axiosError);

    expect(normalized).toBeInstanceOf(ApiError);
    expect(normalized).toMatchObject({
      status: 422,
      code: 'VALIDATION_ERROR',
      fieldErrors: { name: ['Required'] },
    });
  });
});
