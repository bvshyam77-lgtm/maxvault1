import { create } from "zustand";
import type { GithubSettings, SyncStatus, VaultLayout, VaultNode, VaultView } from "@/lib/vault/types";
import { EMPTY_GITHUB, IDLE_SYNC } from "@/lib/vault/types";

export type VaultState = {
  nodes: VaultNode[];
  currentFolderId: string | null;
  view: VaultView;
  layout: VaultLayout;
  query: string;
  github: GithubSettings;
  sync: SyncStatus;
  selectedIds: Set<string>;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setView: (view: VaultView) => void;
  setLayout: (layout: VaultLayout) => void;
  setQuery: (q: string) => void;
  openFolder: (id: string | null) => void;
  // Full implementation in MAXVAULT.zip
};

export const useVaultStore = create<VaultState>((set) => ({
  nodes: [],
  currentFolderId: null,
  view: "drive",
  layout: "grid",
  query: "",
  github: EMPTY_GITHUB,
  sync: IDLE_SYNC,
  selectedIds: new Set(),
  hydrated: false,
  hydrate: async () => set({ hydrated: true }),
  setView: (view) => set({ view }),
  setLayout: (layout) => set({ layout }),
  setQuery: (query) => set({ query }),
  openFolder: (id) => set({ currentFolderId: id }),
}));
