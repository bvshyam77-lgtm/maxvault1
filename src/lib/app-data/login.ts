export function isLoginRequired(error: unknown): boolean {
  if (!error) return false;
  const msg = error instanceof Error ? error.message : String(error);
  return /login|unauthorized|401/i.test(msg);
}

export function isConnectorPending(error: unknown): boolean {
  if (!error) return false;
  const msg = error instanceof Error ? error.message : String(error);
  return /pending|not connected|connector/i.test(msg);
}

export function redirectToLoginIfRequired(error: unknown): boolean {
  if (!isLoginRequired(error)) return false;
  if (typeof window !== "undefined") {
    window.location.href = "/api/auth/sign-in";
  }
  return true;
}
