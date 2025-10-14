import { Metadata } from "next";
import { MagicLinkForm } from "@/components/magic-link-form";
import { TenantSwitcher } from "@/components/tenant-switcher";

export const metadata: Metadata = {
  title: "PoolFlow | Invite",
  description: "Request a secure magic link to access your project."
};

export default function InvitePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-3xl rounded-3xl bg-white p-10 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Request your invite link</h1>
            <p className="mt-2 text-slate-600">
              We'll send a single-use magic link by email or SMS. Links are tenant aware and expire within 15 minutes.
            </p>
          </div>
          <TenantSwitcher />
        </div>
        <div className="mt-8">
          <MagicLinkForm />
        </div>
      </div>
    </main>
  );
}
