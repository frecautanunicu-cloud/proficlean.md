"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PlusCircle, Archive, Calendar as CalendarIcon, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/arhiva", label: "Arhivă & Contracte", icon: Archive },
  { href: "/admin/calendar", label: "Calendar Echipe", icon: CalendarIcon },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen shrink-0 sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">ProfiClean.md</span>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium",
                  isActive
                    ? "bg-slate-800 text-white"
                    : "hover:bg-slate-800/50 hover:text-white"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 mb-6">
          <Link href="/admin/comanda-noua" passHref>
             <Button className="w-full bg-green-500 hover:bg-green-600 text-white justify-start gap-2 shadow-sm shadow-green-500/20">
              <PlusCircle className="w-4 h-4" />
              Comandă Nouă
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-auto p-6">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium",
            pathname === "/admin/setari"
              ? "bg-slate-800 text-white"
              : "hover:bg-slate-800/50 hover:text-white"
          )}
        >
          <Settings className="w-4 h-4" />
          Setări Sistem
        </Link>
      </div>
    </aside>
  );
}
