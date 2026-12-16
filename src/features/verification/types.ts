export type VerificationResult = Record<string, unknown> & {
  status?: string;
  message?: string;
  result?: string;
};

export type VerificationPayload = { code: string };
