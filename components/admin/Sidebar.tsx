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

const navItems = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Arhivă & Contracte",
    href: "/admin/arhiva",
    icon: Archive,
  },
  {
    name: "Calendar Echipe",
    href: "/admin/calendar",
    icon: CalendarDays,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col min-h-screen">
      <div className="p-6">
        <h1 className="text-white text-2xl font-black tracking-tight">
          ProfiClean.md
        </h1>
      </div>

      <div className="px-4 mb-6">
        <Link
          href="/admin/comanda-noua"
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors shadow-lg shadow-green-900/20"
        >
          <PlusCircle className="w-5 h-5" />
          Comandă Nouă
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname.startsWith("/admin") && pathname === "/admin" && item.href === "/admin/dashboard"); // Simple check
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${
                isActive
                  ? "bg-slate-800 text-white"
                  : "hover:bg-slate-800/50 hover:text-white"
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "text-cyan-400" : ""}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <Link
          href="/admin/setari"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${
            pathname === "/admin/setari"
              ? "bg-slate-800 text-white"
              : "hover:bg-slate-800/50 hover:text-white"
          }`}
        >
          <Settings className={`w-5 h-5 ${pathname === "/admin/setari" ? "text-cyan-400" : ""}`} />
          Setări Sistem
        </Link>
      </div>
    </div>
  );
}
