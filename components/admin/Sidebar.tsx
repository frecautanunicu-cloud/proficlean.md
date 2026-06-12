"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, PlusCircle, Archive, Calendar, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Comandă Nouă", href: "/admin/comanda-noua", icon: PlusCircle, isAccent: true },
  { name: "Arhivă & Contracte", href: "/admin/arhiva", icon: Archive },
  { name: "Calendar Echipe", href: "/admin/calendar", icon: Calendar },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-gray-900 text-white shadow-xl">
      <div className="flex h-16 shrink-0 items-center px-6">
        <span className="text-xl font-bold text-white tracking-tight">ProfiClean.md</span>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
        <nav className="flex-1 space-y-2 px-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  item.isAccent
                    ? "bg-green-600 text-white hover:bg-green-700 shadow-sm"
                    : isActive
                      ? "bg-gray-800 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 shrink-0",
                    item.isAccent
                      ? "text-white"
                      : isActive
                        ? "text-white"
                        : "text-gray-400 group-hover:text-white"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>
      <div className="shrink-0 border-t border-gray-800 p-4">
        <Link
          href="/admin/setari"
          className={cn(
            "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
            pathname === "/admin/setari"
              ? "bg-gray-800 text-white"
              : "text-gray-300 hover:bg-gray-800 hover:text-white"
          )}
        >
          <Settings
            className={cn(
              "mr-3 h-5 w-5 shrink-0",
              pathname === "/admin/setari" ? "text-white" : "text-gray-400 group-hover:text-white"
            )}
            aria-hidden="true"
          />
          Setări Sistem
        </Link>
      </div>
    </div>
  )
}
