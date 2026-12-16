import { httpClient } from '@/lib/http/client';
import { unwrapData } from '@/lib/http/envelope';
import type { VerificationPayload, VerificationResult } from './types';

export async function getPublicVerification(
  publicToken: string,
  signal?: AbortSignal,
): Promise<VerificationResult> {
  const response = await httpClient.get<unknown>(
    `/verify/${encodeURIComponent(publicToken)}`,
    { signal },
  );
  return unwrapData<VerificationResult>(response.data);
}

export async function submitPublicVerification(
  publicToken: string,
  payload: VerificationPayload,
  signal?: AbortSignal,
): Promise<VerificationResult> {
  const response = await httpClient.post<unknown>(
    `/verify/${encodeURIComponent(publicToken)}`,
    payload,
    { signal },
  );
  return unwrapData<VerificationResult>(response.data);
}
