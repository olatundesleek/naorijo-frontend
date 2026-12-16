import axios, { type AxiosRequestConfig } from 'axios';
import { apiBaseUrl } from './config';
import { getCsrfToken } from './csrf';
import { normalizeAxiosError } from './errors';

const safeMethods = new Set(['GET', 'HEAD', 'OPTIONS', 'TRACE']);
const defaultFilename = 'origin-print-export';

export { clearCsrfToken, getCsrfToken, setCsrfToken } from './csrf';

export const httpClient = axios.create({
  baseURL: apiBaseUrl(),
  withCredentials: true,
  headers: { Accept: 'application/json' },
});

httpClient.interceptors.request.use((config) => {
  const method = (config.method || 'GET').toUpperCase();
  const csrfToken = getCsrfToken();
  if (typeof window !== 'undefined' && csrfToken && !safeMethods.has(method)) {
    config.headers.set('X-CSRF-Token', csrfToken);
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    throw await normalizeAxiosError(error);
  },
);

export type DownloadOptions = Omit<
  AxiosRequestConfig,
  'url' | 'method' | 'responseType'
>;

export async function downloadFile(
  path: string,
  method: 'POST' | 'GET' = 'POST',
  options: DownloadOptions = {},
) {
  const response = await httpClient.request<Blob>({
    ...options,
    url: path,
    method,
    responseType: 'blob',
  });
  const disposition = response.headers['content-disposition'];

  return {
    blob: response.data,
    filename: filenameFromDisposition(
      typeof disposition === 'string' ? disposition : '',
    ),
  };
}

function filenameFromDisposition(disposition: string) {
  const encodedName = disposition
    .match(/filename\*\s*=\s*UTF-8''([^;]+)/i)?.[1]
    ?.trim();
  const quotedName = disposition.match(/filename\s*=\s*"([^"]*)"/i)?.[1];
  const plainName = disposition.match(/filename\s*=\s*([^;]+)/i)?.[1]?.trim();
  const value = encodedName || quotedName || plainName;

  if (!value) return defaultFilename;
  try {
    return decodeURIComponent(value.replace(/^"|"$/g, '')) || defaultFilename;
  } catch {
    return value || defaultFilename;
  }
}
