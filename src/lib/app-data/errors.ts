export type CallToolErrorKind =
  | "login_required"
  | "connector_pending"
  | "rate_limited"
  | "not_found"
  | "unknown";

export type CallToolErrorState = {
  kind: CallToolErrorKind;
  message: string;
};

export function classifyCallToolError(error: unknown): CallToolErrorState {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : "Unknown error";
  const lower = message.toLowerCase();
  if (lower.includes("login") || lower.includes("unauthorized") || lower.includes("401")) {
    return { kind: "login_required", message };
  }
  if (lower.includes("pending") || lower.includes("not connected")) {
    return { kind: "connector_pending", message };
  }
  if (lower.includes("rate") || lower.includes("429")) {
    return { kind: "rate_limited", message };
  }
  if (lower.includes("not found") || lower.includes("404")) {
    return { kind: "not_found", message };
  }
  return { kind: "unknown", message };
}
