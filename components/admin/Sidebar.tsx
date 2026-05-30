"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  Archive,
  CalendarDays,
  Settings,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Arhivă & Contracte", href: "/admin/arhiva", icon: Archive },
  { name: "Calendar Echipe", href: "/admin/calendar", icon: CalendarDays },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col w-64 bg-slate-900 h-screen fixed top-0 left-0 border-r border-slate-800 text-slate-300">
      <div className="flex items-center justify-center h-16 bg-slate-950/50">
        <span className="text-xl font-bold text-white tracking-wider">
          ProfiClean.md
        </span>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-4">
        <div className="mb-6">
          <Link
            href="/admin/comanda-noua"
            className="flex items-center gap-2 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Comandă Nouă</span>
          </Link>
        </div>

        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive
                    ? "bg-slate-800 text-white"
                    : "hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="p-4 border-t border-slate-800">
        <Link
          href="/admin/setari"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
            pathname === "/admin/setari"
              ? "bg-slate-800 text-white"
              : "hover:bg-slate-800/50 hover:text-white"
          }`}
        >
          <Settings className="w-5 h-5" />
          Setări Sistem
        </Link>
      </div>
    </div>
  );
}
