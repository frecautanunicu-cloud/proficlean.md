"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PlusCircle, Archive, Calendar as CalendarIcon, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Arhivă & Contracte", href: "/admin/arhiva", icon: Archive },
  { name: "Calendar Echipe", href: "/admin/calendar", icon: CalendarIcon },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-screen w-64 bg-gray-900 text-white shadow-xl fixed left-0 top-0 z-50">
      <div className="p-6">
        <h1 className="text-2xl font-black tracking-tight text-white mb-8">
          ProfiClean<span className="text-primary">.md</span>
        </h1>

        <div className="space-y-4">
          <Button
            asChild
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold justify-start py-6 rounded-xl shadow-md transition-all hover:shadow-lg"
          >
            <Link href="/admin/comanda-noua">
              <PlusCircle className="mr-2 h-5 w-5" />
              Comandă Nouă
            </Link>
          </Button>

          <nav className="space-y-2 mt-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all group",
                    isActive
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                  )}
                >
                  <Icon className={cn(
                    "w-5 h-5 transition-colors",
                    isActive ? "text-primary" : "text-gray-400 group-hover:text-white"
                  )} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="mt-auto p-6">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all group",
            pathname === "/admin/setari"
              ? "bg-gray-800 text-white"
              : "text-gray-400 hover:text-white hover:bg-gray-800/50"
          )}
        >
          <Settings className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
          Setări Sistem
        </Link>
      </div>
    </div>
  );
}
