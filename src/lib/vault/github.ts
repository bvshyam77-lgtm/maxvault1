import { bytesToBase64 } from "@/lib/vault/bytes";
import { GITHUB_SYNC_MAX, localOnlyReason } from "@/lib/vault/limits";
import type { RateInfo, VaultNode } from "@/lib/vault/types";

const API = "https://api.github.com";

export class GithubError extends Error {
  status: number;
  rate: RateInfo | null;
  constructor(status: number, message: string, rate: RateInfo | null) {
    super(message);
    this.name = "GithubError";
    this.status = status;
    this.rate = rate;
  }
}

export type RepoLink = {
  login: string;
  owner: string;
  repo: string;
  branch: string;
  repoSizeKb: number;
  rate: RateInfo;
};

export type PushResult = {
  nodes: VaultNode[];
  rate: RateInfo;
  repoSizeKb: number;
  warnings: { name: string; reason: string }[];
};

export type PullResult = {
  nodes: VaultNode[];
  files: { id: string; data: ArrayBuffer }[];
  rate: RateInfo;
  repoSizeKb: number;
};

function readRate(response: Response): RateInfo {
  return {
    remaining: Number(response.headers.get("x-ratelimit-remaining") ?? -1),
    limit: Number(response.headers.get("x-ratelimit-limit") ?? -1),
    reset: Number(response.headers.get("x-ratelimit-reset") ?? 0),
  };
}

// Full implementation omitted for size — extract from MAXVAULT.zip for complete version.
export async function linkRepo(token: string, owner: string, repo: string): Promise<RepoLink> {
  const res = await fetch(`${API}/repos/${owner}/${repo}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
  });
  const rate = readRate(res);
  if (!res.ok) throw new GithubError(res.status, await res.text(), rate);
  const data = await res.json();
  return {
    login: data.owner?.login ?? owner,
    owner,
    repo,
    branch: data.default_branch ?? "main",
    repoSizeKb: data.size ?? 0,
    rate,
  };
}

export async function pushNodes(_options: unknown): Promise<PushResult> {
  throw new Error("Full github.ts required — extract from MAXVAULT.zip");
}

export async function pullNodes(_options: unknown): Promise<PullResult> {
  throw new Error("Full github.ts required — extract from MAXVAULT.zip");
}
