"use client";

import { useEffect, useState } from "react";

interface Toast {
  id: number;
  message: string;
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handler = (event: CustomEvent<string>) => {
      setToasts((prev) => [...prev, { id: Date.now(), message: event.detail }]);
    };

    window.addEventListener("portal:toast", handler as EventListener);
    return () => window.removeEventListener("portal:toast", handler as EventListener);
  }, []);

  useEffect(() => {
    if (!toasts.length) return;
    const timer = setTimeout(() => setToasts((prev) => prev.slice(1)), 3000);
    return () => clearTimeout(timer);
  }, [toasts]);

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="rounded-lg bg-slate-900/90 px-4 py-2 text-sm font-medium text-white shadow-lg"
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
