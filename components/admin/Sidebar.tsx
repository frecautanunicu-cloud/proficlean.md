"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, PlusCircle, Archive, Calendar, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Comandă Nouă", href: "/admin/comanda-noua", icon: PlusCircle, isButton: true },
  { name: "Arhivă & Contracte", href: "/admin/arhiva", icon: Archive },
  { name: "Calendar Echipe", href: "/admin/calendar", icon: Calendar },
]

const bottomNavigation = [
  { name: "Setări Sistem", href: "/admin/setari", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-slate-900 text-slate-300">
      <div className="flex h-16 items-center px-6">
        <span className="text-xl font-bold text-white tracking-wide">ProfiClean.md</span>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center px-3 py-2 text-sm font-medium rounded-md",
                item.isButton
                  ? "bg-emerald-600 text-white hover:bg-emerald-700 mt-4 mb-2 shadow-sm"
                  : isActive
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white",
                !item.isButton && "transition-colors"
              )}
            >
              <item.icon
                className={cn(
                  "mr-3 flex-shrink-0 h-5 w-5",
                  item.isButton ? "text-emerald-100" : isActive ? "text-slate-300" : "text-slate-400 group-hover:text-slate-300"
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4">
        {bottomNavigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                isActive ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon
                className={cn(
                  "mr-3 flex-shrink-0 h-5 w-5",
                  isActive ? "text-slate-300" : "text-slate-400 group-hover:text-slate-300"
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
