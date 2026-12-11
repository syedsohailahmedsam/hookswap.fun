"use client";

import { type ReactNode } from "react";

export function FeatureGate({
  enabled = true,
  fallback = null,
  children,
}: {
  enabled?: boolean;
  fallback?: ReactNode;
  children: ReactNode;
}) {
  if (!enabled) return <>{fallback}</>;
  return <>{children}</>;
}
