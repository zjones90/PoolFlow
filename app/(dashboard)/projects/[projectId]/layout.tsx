"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { StageBadge } from "@/components/stage-badge";
import { useTenantData } from "@/lib/use-tenant-data";

export default function ProjectLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { projectId: string };
}) {
  const { tenantProjects } = useTenantData();
  const project = tenantProjects.find((p) => p.id === params.projectId);

  if (!project) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
        Project not available for this tenant.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/(dashboard)/projects" className="inline-flex items-center gap-2 text-sm text-slate-500">
        <ArrowLeftIcon className="h-4 w-4" /> Back to projects
      </Link>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold text-slate-900">{project.name}</h2>
            <p className="text-sm text-slate-500">{project.address}</p>
            <dl className="grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
              <div>
                <dt className="font-medium text-slate-500">Homeowners</dt>
                <dd className="text-slate-700">{project.homeowner.name}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Project manager</dt>
                <dd className="text-slate-700">{project.manager}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Next milestone</dt>
                <dd className="text-slate-700">{project.nextMilestone}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Contract value</dt>
                <dd className="text-slate-700">
                  {project.contractValue.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                </dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <StageBadge stage={project.stage} />
            <div className="w-64">
              <p className="text-xs font-semibold uppercase text-slate-500">Stage progression</p>
              <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-brand-500"
                  style={{ width: `${Math.round(project.stageProgress * 100)}%` }}
                />
              </div>
              <p className="mt-2 text-sm font-medium text-slate-600">
                {Math.round(project.stageProgress * 100)}% complete
              </p>
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
