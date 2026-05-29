"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Plus, Archive, CalendarDays, Settings } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Comandă Nouă",
    href: "/admin/comanda-noua",
    icon: Plus,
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
    <div className="flex flex-col h-screen w-64 bg-gray-900 text-gray-300 border-r border-gray-800">
      <div className="h-16 flex items-center px-6 border-b border-gray-800">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <span className="text-xl font-bold text-white tracking-tight">ProfiClean.md</span>
        </Link>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href

          if (item.isButton) {
            return (
              <div key={item.href} className="py-3 px-3">
                <Button
                  asChild
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold h-11 justify-start gap-2 rounded-lg"
                >
                  <Link href={item.href}>
                    <item.icon className="w-5 h-5" />
                    {item.title}
                  </Link>
                </Button>
              </div>
            )
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-gray-800 text-white"
                  : "hover:bg-gray-800/50 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-emerald-500" : "text-gray-400")} />
              {item.title}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-gray-800">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
            pathname === "/admin/setari"
              ? "bg-gray-800 text-white"
              : "hover:bg-gray-800/50 hover:text-white"
          )}
        >
          <Settings className={cn("w-5 h-5", pathname === "/admin/setari" ? "text-emerald-500" : "text-gray-400")} />
          Setări Sistem
        </Link>
      </div>
    </div>
  )
}
