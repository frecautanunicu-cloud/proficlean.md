"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, PlusCircle, Archive, Calendar as CalendarIcon, Settings, Droplets } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Arhivă & Contracte", href: "/admin/arhiva", icon: Archive },
  { name: "Calendar Echipe", href: "/admin/calendar", icon: CalendarIcon },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col w-64 bg-slate-950 border-r border-slate-800 text-slate-300 min-h-screen">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-cyan-500/10 p-2 rounded-xl border border-cyan-500/20">
            <Droplets className="w-6 h-6 text-cyan-400" />
        </div>
        <span className="text-xl font-bold text-white">ProfiClean.md</span>
      </div>

      <div className="px-4 pb-4">
        <Link
            href="/admin/comanda-noua"
            className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors w-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm shadow-emerald-900/20"
            )}
        >
            <PlusCircle className="w-5 h-5" />
            Comandă Nouă
        </Link>
      </div>

      <div className="flex-1 px-4 space-y-1 mt-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors",
                isActive
                  ? "bg-slate-800/50 text-cyan-400 border border-slate-700/50"
                  : "hover:bg-slate-900 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-cyan-400" : "text-slate-400")} />
              {item.name}
            </Link>
          )
        })}
      </div>

      <div className="p-4 mt-auto">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors",
            pathname === "/admin/setari"
              ? "bg-slate-800/50 text-cyan-400 border border-slate-700/50"
              : "hover:bg-slate-900 hover:text-white"
          )}
        >
          <Settings className="w-5 h-5 text-slate-400" />
          Setări Sistem
        </Link>
      </div>
    </div>
  )
}
