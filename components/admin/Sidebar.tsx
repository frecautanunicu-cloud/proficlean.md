"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  Archive,
  Calendar,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

const mainLinks = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Arhivă & Contracte", href: "/admin/arhiva", icon: Archive },
  { name: "Calendar Echipe", href: "/admin/calendar", icon: Calendar },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-950 text-slate-300 flex flex-col h-screen sticky top-0 border-r border-slate-800">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800/50">
        <h1 className="text-xl font-black text-white tracking-tight">ProfiClean<span className="text-primary">.md</span></h1>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
        <div className="space-y-1">
          {mainLinks.map((link) => {
            const isActive = pathname === link.href || (pathname === "/admin" && link.href === "/admin/dashboard");
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors duration-200",
                  isActive
                    ? "bg-slate-800/50 text-white"
                    : "hover:bg-slate-900/50 hover:text-white"
                )}
              >
                <link.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-slate-400")} />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <Link
            href="/admin/comanda-noua"
            className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-[0_0_15px_rgba(5,150,105,0.3)] hover:shadow-[0_0_20px_rgba(5,150,105,0.5)]"
          >
            <PlusCircle className="w-5 h-5" />
            Comandă Nouă
          </Link>
        </div>
      </div>

      {/* Bottom Settings */}
      <div className="p-4 border-t border-slate-800/50">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors duration-200",
            pathname === "/admin/setari"
              ? "bg-slate-800/50 text-white"
              : "hover:bg-slate-900/50 hover:text-white"
          )}
        >
          <Settings className={cn("w-5 h-5", pathname === "/admin/setari" ? "text-primary" : "text-slate-400")} />
          Setări Sistem
        </Link>
      </div>
    </aside>
  );
}