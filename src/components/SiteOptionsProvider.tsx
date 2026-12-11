"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type SiteOptions = {
  showAdvanced: boolean;
  setShowAdvanced: (v: boolean) => void;
};

const SiteOptionsContext = createContext<SiteOptions | null>(null);

export function SiteOptionsProvider({ children }: { children: ReactNode }) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  return (
    <SiteOptionsContext.Provider value={{ showAdvanced, setShowAdvanced }}>
      {children}
    </SiteOptionsContext.Provider>
  );
}

export function useSiteOptions() {
  const ctx = useContext(SiteOptionsContext);
  if (!ctx) throw new Error("useSiteOptions must be used within SiteOptionsProvider");
  return ctx;
}
