"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { tenants } from "@/data/tenants";

export type Tenant = (typeof tenants)[number];

interface TenantContextValue {
  tenant: Tenant;
  setTenantById: (tenantId: string) => void;
}

const TenantContext = createContext<TenantContextValue | undefined>(undefined);

export function TenantProvider({ children }: { children: React.ReactNode }) {
  const [tenantId, setTenantId] = useState<string>(tenants[0].id);

  const value = useMemo(() => {
    const tenant = tenants.find((t) => t.id === tenantId) ?? tenants[0];
    return {
      tenant,
      setTenantById: setTenantId
    } satisfies TenantContextValue;
  }, [tenantId]);

  return <TenantContext.Provider value={value}>{children}</TenantContext.Provider>;
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error("useTenant must be used within TenantProvider");
  }
  return context;
}
