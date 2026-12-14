import { useEffect } from "react";
import { useVaultStore } from "@/lib/vault/store";

export function DriveApp() {
  const hydrate = useVaultStore((s) => s.hydrate);
  const hydrated = useVaultStore((s) => s.hydrated);
  const view = useVaultStore((s) => s.view);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg text-fg">
        Loading MAXVAULT…
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <header className="border-b border-line px-6 py-4">
        <h1 className="font-display text-3xl text-fg">MAXVAULT</h1>
        <p className="text-sm text-muted">Private cloud storage · view: {view}</p>
      </header>
      <main className="flex-1 p-6">
        <p className="text-muted">
          Full Drive UI is in MAXVAULT.zip. Extract and push the complete source for file
          upload, folders, search, trash, and GitHub sync.
        </p>
      </main>
    </div>
  );
}
