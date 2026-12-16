import axios, { type AxiosError } from 'axios';

export type ApiFailure = {
  message?: string;
  error?: string;
  code?: string;
  details?: Record<string, string | string[]>;
  errors?: Record<string, string | string[]>;
};

export class ApiError extends Error {
  status: number;
  code?: string;
  fieldErrors?: Record<string, string | string[]>;

  constructor(status: number, body: ApiFailure = {}) {
    const responseMessage =
      status >= 400 && status < 500 && ![401, 403, 404, 429].includes(status)
        ? body.message
        : undefined;
    super(
      responseMessage ||
        (status === 0 ? body.message : undefined) ||
        fallbackMessage(status),
    );
    this.name = 'ApiError';
    this.status = status;
    this.code = body.code;
    this.fieldErrors = body.details || body.errors;
  }
}

export function errorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 401)
      return 'Your session has ended. Please sign in again.';
    if (error.status === 403) return 'You don’t have access to this action.';
    if (error.status === 404) return 'This information is no longer available.';
    if (error.status === 429)
      return 'Too many attempts. Please wait a moment and try again.';
    if (error.status >= 500)
      return 'The service is temporarily unavailable. Please try again.';
    return error.message;
  }
  return 'Something went wrong. Please try again.';
}

export function fallbackMessage(status: number) {
  if (status === 401) return 'Your session has ended. Please sign in again.';
  if (status === 403) return 'You don’t have permission to do that.';
  if (status === 404) return 'This information is no longer available.';
  if (status === 429)
    return 'Too many attempts. Please wait a moment and try again.';
  if (status >= 500)
    return 'The service is temporarily unavailable. Please try again.';
  return 'The request could not be completed.';
}

const networkErrorMessage =
  'We couldn’t reach the service. Check your connection and try again.';

export async function normalizeAxiosError(error: unknown): Promise<unknown> {
  if (axios.isCancel(error)) return error;
  if (!axios.isAxiosError(error)) return error;

  const response = (error as AxiosError).response;
  if (!response) return new ApiError(0, { message: networkErrorMessage });

  return new ApiError(response.status, await failureFrom(response.data));
}

async function failureFrom(value: unknown): Promise<ApiFailure> {
  let body = value;

  if (typeof Blob !== 'undefined' && body instanceof Blob) {
    body = await parseJson(body.text());
  } else if (typeof body === 'string') {
    body = await parseJson(Promise.resolve(body));
  }

  return body && typeof body === 'object' && !Array.isArray(body)
    ? (body as ApiFailure)
    : {};
}

async function parseJson(text: Promise<string>): Promise<unknown> {
  try {
    return JSON.parse(await text);
  } catch {
    return {};
  }
}
