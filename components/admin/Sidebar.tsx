"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  Archive,
  CalendarDays,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  const links = [
    {
      href: "/admin/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/admin/comanda-noua",
      label: "Comandă Nouă",
      icon: PlusCircle,
      accent: true,
    },
    {
      href: "/admin/arhiva",
      label: "Arhivă & Contracte",
      icon: Archive,
    },
    {
      href: "/admin/calendar",
      label: "Calendar Echipe",
      icon: CalendarDays,
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-black text-white tracking-tight">ProfiClean<span className="text-primary">.md</span></h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          if (link.accent) {
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors mt-6 mb-6 shadow-sm",
                  isActive && "ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-900"
                )}
              >
                <Icon className="w-5 h-5" />
                {link.label}
              </Link>
            );
          }

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors hover:text-white hover:bg-slate-800",
                isActive && "bg-slate-800 text-white font-semibold"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors hover:text-white hover:bg-slate-800",
            pathname === "/admin/setari" && "bg-slate-800 text-white font-semibold"
          )}
        >
          <Settings className="w-5 h-5" />
          Setări Sistem
        </Link>
      </div>
    </aside>
  );
}
