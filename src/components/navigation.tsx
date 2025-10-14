"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChatBubbleLeftRightIcon,
  DocumentChartBarIcon,
  DocumentDuplicateIcon,
  FolderOpenIcon,
  HomeIcon,
  UsersIcon,
  CreditCardIcon,
  CalendarIcon
} from "@heroicons/react/24/outline";
import clsx from "classnames";

const links = [
  { href: "/(dashboard)/projects", label: "Projects", icon: FolderOpenIcon },
  { href: "/(dashboard)/messaging", label: "Messaging", icon: ChatBubbleLeftRightIcon },
  { href: "/(dashboard)/files", label: "Files", icon: DocumentDuplicateIcon },
  { href: "/(dashboard)/appointments", label: "Appointments", icon: CalendarIcon },
  { href: "/(dashboard)/invoices", label: "Invoices", icon: CreditCardIcon },
  { href: "/(dashboard)/admin", label: "Admin", icon: UsersIcon },
  { href: "/(dashboard)/reports", label: "Reports", icon: DocumentChartBarIcon }
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      <Link
        href="/(dashboard)/projects"
        className="mb-4 flex items-center gap-3 rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white shadow-lg"
      >
        <HomeIcon className="h-5 w-5" />
        Project overview
      </Link>
      {links.map((link) => {
        const Icon = link.icon;
        const active = pathname?.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
              active ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <Icon className="h-5 w-5" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
