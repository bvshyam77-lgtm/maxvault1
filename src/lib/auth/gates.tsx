import type { ReactNode } from "react";
import { useCurrentUserState } from "./use-current-user";

export function RedirectToSignIn() {
  if (typeof window !== "undefined") {
    window.location.href = "/api/auth/sign-in";
  }
  return null;
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return null;
  if (!user) return <RedirectToSignIn />;
  return <>{children}</>;
}
