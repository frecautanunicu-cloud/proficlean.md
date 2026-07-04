"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Plus, Archive, CalendarDays, Settings } from "lucide-react"

import { cn } from "@/lib/utils"

export function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    {
      title: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Arhivă & Contracte",
      href: "#",
      icon: Archive,
    },
    {
      title: "Calendar Echipe",
      href: "#",
      icon: CalendarDays,
    },
  ]

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-900 text-slate-50 transition-transform md:translate-x-0">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-slate-800">
        <span className="text-xl font-bold tracking-tight text-white">ProfiClean.md</span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link
          href="/admin/comanda-noua"
          className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700 mb-4"
        >
          <Plus className="h-5 w-5" />
          Comandă Nouă
        </Link>

        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-50"
                )}
              >
                <item.icon className={cn("h-5 w-5", isActive ? "text-blue-400" : "text-slate-400")} />
                {item.title}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-800">
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800/50 hover:text-slate-50"
        >
          <Settings className="h-5 w-5" />
          Setări Sistem
        </Link>
      </div>
    </aside>
  )
}
