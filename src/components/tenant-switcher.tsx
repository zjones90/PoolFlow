"use client";

import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon, BuildingOffice2Icon } from "@heroicons/react/24/outline";
import clsx from "classnames";
import { Fragment } from "react";
import { useTenant } from "@/lib/tenant-context";
import { tenants } from "@/data/tenants";

interface TenantSwitcherProps {
  variant?: "default" | "compact";
}

export function TenantSwitcher({ variant = "default" }: TenantSwitcherProps) {
  const { tenant, setTenantById } = useTenant();

  return (
    <Listbox value={tenant} onChange={(value) => setTenantById(value.id)}>
      <div className={clsx("relative", variant === "compact" && "w-48")}>        
        <Listbox.Button
          className={clsx(
            "flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm shadow-sm transition",
            variant === "compact" ? "text-xs" : "text-sm"
          )}
        >
          <BuildingOffice2Icon className="h-4 w-4 text-slate-500" />
          <span className="block truncate font-medium text-slate-700">{tenant.name}</span>
          <ChevronUpDownIcon className="ml-auto h-5 w-5 text-slate-400" />
        </Listbox.Button>
        <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
          <Listbox.Options className="absolute z-20 mt-2 max-h-60 w-full overflow-auto rounded-xl border border-slate-200 bg-white py-2 text-sm shadow-lg">
            {tenants.map((option) => (
              <Listbox.Option
                key={option.id}
                className={({ active }) =>
                  clsx(
                    "flex cursor-pointer items-center gap-2 px-4 py-2",
                    active ? "bg-brand-50 text-brand-600" : "text-slate-700"
                  )
                }
                value={option}
              >
                <span className="block truncate font-medium">{option.name}</span>
                {tenant.id === option.id ? (
                  <CheckIcon className="ml-auto h-4 w-4" />
                ) : null}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
}
