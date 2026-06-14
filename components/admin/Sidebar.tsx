"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, PlusCircle, Archive, CalendarDays, Settings } from "lucide-react"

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
      href: "/admin/arhiva",
      icon: Archive,
    },
    {
      title: "Calendar Echipe",
      href: "/admin/calendar",
      icon: CalendarDays,
    },
  ]

  return (
    <div className="flex h-screen w-64 flex-col bg-gray-900 text-white">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-gray-800">
        <span className="text-xl font-bold tracking-tight text-white">
          ProfiClean<span className="text-green-500">.md</span>
        </span>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-2">
        <Link
          href="/admin/comanda-noua"
          className="flex items-center gap-3 rounded-lg bg-green-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors mb-2 shadow-sm"
        >
          <PlusCircle className="h-5 w-5" />
          Comandă Nouă
        </Link>

        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname === "/admin" && item.href === "/admin/dashboard")

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-gray-800 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.title}
            </Link>
          )
        })}
      </div>

      {/* Bottom Settings */}
      <div className="p-3 border-t border-gray-800">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            pathname === "/admin/setari"
              ? "bg-gray-800 text-white"
              : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
          )}
        >
          <Settings className="h-5 w-5" />
          Setări Sistem
        </Link>
      </div>
    </div>
  )
}
