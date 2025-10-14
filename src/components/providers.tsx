"use client";

import { TenantProvider } from "@/lib/tenant-context";
import { Toaster } from "@/components/ui/toaster";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TenantProvider>
      {children}
      <Toaster />
    </TenantProvider>
  );
}
