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

const sidebarLinks = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Comandă Nouă",
    href: "/admin/comanda-noua",
    icon: PlusCircle,
    isButton: true,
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
    <aside className="w-64 bg-[#1e293b] text-white h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <div className="text-2xl font-black tracking-tight text-white">
          Profi<span className="text-primary">Clean.md</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href || pathname?.startsWith(link.href);
          const Icon = link.icon;

          if (link.isButton) {
            return (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-3 px-3 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-medium transition-colors my-4 shadow-sm"
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          }

          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
            pathname === "/admin/setari"
              ? "bg-white/10 text-white"
              : "text-slate-400 hover:bg-white/5 hover:text-white"
          )}
        >
          <Settings className="w-5 h-5" />
          Setări Sistem
        </Link>
      </div>
    </aside>
  );
}
