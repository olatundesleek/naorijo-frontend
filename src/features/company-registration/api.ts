import { httpClient } from '@/lib/http/client';
import type { CompanyRegistrationPayload } from './types';

export function companyRegistrationPayload(
  companyName: string,
): CompanyRegistrationPayload {
  return { companyName: companyName.trim() };
}

export function createUserPayload(
  values: Record<string, string>,
  extras: Record<string, unknown> = {},
) {
  const payload: Record<string, unknown> = {
    ...extras,
    email: values.email.trim(),
    password: values.password,
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
  };
  if (values.middleName?.trim()) payload.middleName = values.middleName.trim();
  if (values.role) payload.role = values.role;
  return payload;
}

export async function registerCompany(
  payload: CompanyRegistrationPayload,
  signal?: AbortSignal,
): Promise<unknown> {
  const response = await httpClient.post<unknown>(
    '/auth/register-company',
    payload,
    { signal },
  );
  return response.data;
}
