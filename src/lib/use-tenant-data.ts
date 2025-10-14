"use client";

import { useMemo } from "react";
import { useTenant } from "@/lib/tenant-context";
import { projects } from "@/data/projects";

export function useTenantData() {
  const { tenant, setTenantById } = useTenant();
  const tenantProjects = useMemo(() => projects.filter((project) => project.tenantId === tenant.id), [tenant.id]);
  return {
    tenant,
    tenantProjects,
    setTenantById
  };
}
