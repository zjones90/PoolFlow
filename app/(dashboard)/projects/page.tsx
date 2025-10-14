"use client";

import Link from "next/link";
import { ArrowTopRightOnSquareIcon, EllipsisHorizontalIcon } from "@heroicons/react/24/outline";
import { StageBadge } from "@/components/stage-badge";
import { useTenantData } from "@/lib/use-tenant-data";

export default function ProjectsPage() {
  const { tenantProjects } = useTenantData();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-slate-900">Active projects</h2>
        <p className="text-sm text-slate-600">
          Centralized visibility into every homeowner journey across sales, design, permitting, build, and startup stages.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {tenantProjects.map((project) => (
          <Link
            key={project.id}
            href={`/(dashboard)/projects/${project.id}`}
            className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{project.name}</h3>
                  <p className="text-sm text-slate-500">{project.address}</p>
                </div>
                <StageBadge stage={project.stage} />
              </div>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-slate-500">Homeowners</dt>
                  <dd className="font-semibold text-slate-800">{project.homeowner.name}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Project manager</dt>
                  <dd className="font-semibold text-slate-800">{project.manager}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Contract value</dt>
                  <dd className="font-semibold text-slate-800">
                    {project.contractValue.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD"
                    })}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Next milestone</dt>
                  <dd className="font-semibold text-slate-800">{project.nextMilestone}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm text-brand-600">
              <span className="inline-flex items-center gap-2 font-semibold">
                View project <ArrowTopRightOnSquareIcon className="h-4 w-4" />
              </span>
              <EllipsisHorizontalIcon className="h-5 w-5 text-slate-400 transition group-hover:text-brand-500" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
