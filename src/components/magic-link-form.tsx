"use client";

import { useState } from "react";
import { useTenant } from "@/lib/tenant-context";
import { sendPortalEvent } from "@/lib/send-portal-event";

export function MagicLinkForm() {
  const { tenant } = useTenant();
  const [contactMethod, setContactMethod] = useState<"email" | "sms">("email");
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    sendPortalEvent("toast", `Magic link queued via ${contactMethod.toUpperCase()} for ${tenant.name}`);
    setLoading(false);
    setValue("");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setContactMethod("email")}
          className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
            contactMethod === "email"
              ? "border-brand-400 bg-brand-50 text-brand-600"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          Email
        </button>
        <button
          type="button"
          onClick={() => setContactMethod("sms")}
          className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
            contactMethod === "sms"
              ? "border-brand-400 bg-brand-50 text-brand-600"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          SMS
        </button>
      </div>
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        {contactMethod === "email" ? "Email address" : "Mobile phone"}
        <input
          required
          value={value}
          onChange={(event) => setValue(event.target.value)}
          type={contactMethod === "email" ? "email" : "tel"}
          placeholder={contactMethod === "email" ? "you@example.com" : "+1 555-555-5555"}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-base shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
        />
      </label>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-brand-400"
      >
        {loading ? "Sending..." : "Send magic link"}
      </button>
      <p className="text-sm text-slate-500">
        Magic links respect tenant quiet hours and expire automatically. Reply HELP to SMS messages for support or STOP to opt out.
      </p>
    </form>
  );
}
