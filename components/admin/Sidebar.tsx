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

const navItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Arhivă & Contracte",
    href: "/admin/arhiva",
    icon: Archive,
  },
  {
    title: "Calendar Echipe",
    href: "/admin/calendar",
    icon: CalendarDays,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-screen w-64 bg-gray-900 text-white border-r border-gray-800">
      {/* Logo Area */}
      <div className="p-6">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tight text-white">
            ProfiClean<span className="text-primary">.md</span>
          </span>
        </Link>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 px-4 py-2 space-y-2">
        {/* Special Button for Comandă Nouă */}
        <Link
          href="/admin/comanda-noua"
          className="flex items-center gap-3 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-colors mb-6 shadow-sm"
        >
          <PlusCircle className="w-5 h-5" />
          Comandă Nouă
        </Link>

        {/* Other Links */}
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-colors",
                  isActive
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-gray-400")} />
                {item.title}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Settings at the bottom */}
      <div className="p-4 mt-auto">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-colors",
            pathname.startsWith("/admin/setari")
              ? "bg-gray-800 text-white"
              : "text-gray-400 hover:text-white hover:bg-gray-800/50"
          )}
        >
          <Settings className={cn("w-5 h-5", pathname.startsWith("/admin/setari") ? "text-primary" : "text-gray-400")} />
          Setări Sistem
        </Link>
      </div>
    </div>
  );
}
