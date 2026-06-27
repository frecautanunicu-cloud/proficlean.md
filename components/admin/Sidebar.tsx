"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  PlusCircle,
  Archive,
  CalendarDays,
  Settings,
} from "lucide-react"

const navItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Comandă Nouă",
    href: "/admin/comanda-noua",
    icon: PlusCircle,
    isButton: true,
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
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 h-screen bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <span className="text-white text-xl font-black tracking-tight">ProfiClean.md</span>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href

          if (item.isButton) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm transition-colors mt-4 mb-4"
              >
                <item.icon className="w-5 h-5" />
                {item.title}
              </Link>
            )
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                isActive
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.title}
            </Link>
          )
        })}
      </div>

      {/* Footer Navigation */}
      <div className="px-4 py-6 border-t border-slate-800">
        <Link
          href="/admin/setari"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
            pathname === "/admin/setari"
              ? "bg-emerald-500/10 text-emerald-400"
              : "hover:bg-slate-800 hover:text-white"
          }`}
        >
          <Settings className="w-5 h-5" />
          Setări Sistem
        </Link>
      </div>
    </aside>
  )
}
