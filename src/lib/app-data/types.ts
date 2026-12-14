export const CONNECTOR_TOKEN_HEADER = "x-connector-token";

export const ConnectorType = {
  GoogleCalendar: "google-calendar",
  GoogleDrive: "google-drive",
} as const;

export type ConnectorTypeName = (typeof ConnectorType)[keyof typeof ConnectorType];

export type ToolArgs = Record<string, unknown>;

export type CallToolOptions = {
  connector?: ConnectorTypeName;
  timeoutMs?: number;
};

export type CallToolResult = {
  ok: boolean;
  data?: unknown;
  error?: string;
};

export const GoogleCalendarTools = {
  listEvents: "list_events",
} as const;

export const GoogleDriveTools = {
  listFiles: "list_files",
} as const;
