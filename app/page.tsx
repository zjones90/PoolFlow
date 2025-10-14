import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { TenantSwitcher } from "@/components/tenant-switcher";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <section className="mx-auto w-full max-w-2xl rounded-3xl bg-white p-10 shadow-xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-slate-900">PoolFlow Portal</h1>
          <TenantSwitcher variant="compact" />
        </div>
        <p className="mt-4 text-slate-600">
          Track every milestone of your pool project, approve deliverables, and stay connected with your build team.
        </p>
        <div className="mt-8 grid gap-4">
          <Link
            href="/invite"
            className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-brand-600"
          >
            Open invite link
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
          <Link
            href="/(dashboard)/projects"
            className="inline-flex items-center justify-center rounded-xl border border-brand-200 px-6 py-3 text-base font-semibold text-brand-600 hover:border-brand-300 hover:bg-brand-50"
          >
            Continue to dashboard
          </Link>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Secure sign-in links are delivered via email or SMS. Requests placed outside of tenant quiet hours will be queued.
        </p>
      </section>
    </main>
  );
}
