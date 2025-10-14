import { TenantSwitcher } from "@/components/tenant-switcher";
import { Navigation } from "@/components/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="hidden w-72 border-r border-slate-200 bg-white/80 p-6 lg:block">
        <Navigation />
      </aside>
      <div className="flex w-full flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white/70 px-6 py-4 backdrop-blur">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">PoolFlow</h1>
            <p className="text-sm text-slate-500">Project operations workspace</p>
          </div>
          <TenantSwitcher />
        </header>
        <main className="flex-1 overflow-y-auto bg-slate-50 p-6">{children}</main>
      </div>
    </div>
  );
}
