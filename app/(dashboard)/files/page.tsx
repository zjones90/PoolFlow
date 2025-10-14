"use client";

import { useMemo } from "react";
import { useTenantData } from "@/lib/use-tenant-data";

const fileLibrary = [
  { id: "file-1", projectId: "proj-101", name: "Structural plans v4.pdf", uploadedBy: "Morgan Lee", uploadedAt: "2024-03-30" },
  { id: "file-2", projectId: "proj-101", name: "Equipment selections.xlsx", uploadedBy: "Ana Sanchez", uploadedAt: "2024-03-26" },
  { id: "file-3", projectId: "proj-202", name: "3D render.mp4", uploadedBy: "Sydney Roy", uploadedAt: "2024-04-02" }
];

export default function FilesPage() {
  const { tenantProjects } = useTenantData();
  const { tenantFiles, projectLookup } = useMemo(() => {
    const tenantProjectIds = new Set(tenantProjects.map((project) => project.id));
    return {
      tenantFiles: fileLibrary.filter((file) => tenantProjectIds.has(file.projectId)),
      projectLookup: Object.fromEntries(tenantProjects.map((project) => [project.id, project.name])) as Record<string, string>
    };
  }, [tenantProjects]);

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-slate-900">File library</h2>
        <p className="text-sm text-slate-600">
          Secure storage powered by Firebase Storage + Dropbox Sign for contract workflows.
        </p>
      </header>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-3">File</th>
              <th className="px-6 py-3">Project</th>
              <th className="px-6 py-3">Uploaded by</th>
              <th className="px-6 py-3">Uploaded</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tenantFiles.map((file) => (
              <tr key={file.id} className="hover:bg-slate-50">
                <td className="px-6 py-3 font-medium text-slate-800">{file.name}</td>
                <td className="px-6 py-3 text-slate-600">{projectLookup[file.projectId]}</td>
                <td className="px-6 py-3 text-slate-600">{file.uploadedBy}</td>
                <td className="px-6 py-3 text-slate-600">{new Date(file.uploadedAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {!tenantFiles.length && (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center text-slate-500">
                  No files uploaded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
