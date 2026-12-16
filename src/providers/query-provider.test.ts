import { describe, expect, it } from 'vitest';
import { createAppQueryClient } from './query-provider';
import { ApiError } from '@/lib/http/errors';

describe('app query client defaults', () => {
  it('avoids automatic refetches and mutation retries', () => {
    const queryClient = createAppQueryClient();
    const defaults = queryClient.getDefaultOptions();

    expect(defaults.queries?.staleTime).toBe(30_000);
    expect(defaults.queries?.gcTime).toBe(5 * 60_000);
    expect(defaults.queries?.refetchOnWindowFocus).toBe(false);
    expect(defaults.queries?.refetchOnReconnect).toBe(false);
    expect(defaults.queries?.refetchOnMount).toBe(false);
    expect(defaults.mutations?.retry).toBe(false);
  });

  it('does not retry 4xx query failures and limits other retries', () => {
    const queryClient = createAppQueryClient();
    const retry = queryClient.getDefaultOptions().queries?.retry;
    if (typeof retry !== 'function')
      throw new Error('Expected a retry function');

    expect(retry(0, new ApiError(422, { message: 'Invalid' }))).toBe(false);
    expect(retry(0, new ApiError(503))).toBe(true);
    expect(retry(1, new ApiError(503))).toBe(false);
  });
});
