"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, PlusCircle, FileText, Calendar, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Comandă Nouă", href: "/admin/comanda-noua", icon: PlusCircle, isButton: true },
  { name: "Arhivă & Contracte", href: "/admin/arhiva", icon: FileText },
  { name: "Calendar Echipe", href: "/admin/calendar", icon: Calendar },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-gray-900">
      <div className="flex h-16 items-center justify-center border-b border-gray-800">
        <h1 className="text-xl font-bold text-white">ProfiClean.md</h1>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href

          if (item.isButton) {
             return (
               <Link
                key={item.name}
                href={item.href}
                className="mt-4 mb-4 flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
                {item.name}
              </Link>
             )
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                isActive
                  ? "bg-gray-800 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white",
                "group flex items-center rounded-md px-2 py-3 text-sm font-medium"
              )}
            >
              <item.icon
                className={cn(
                  isActive ? "text-white" : "text-gray-400 group-hover:text-white",
                  "mr-3 h-5 w-5 flex-shrink-0"
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-gray-800 p-4">
        <Link
          href="/admin/setari"
          className={cn(
            pathname === "/admin/setari"
              ? "bg-gray-800 text-white"
              : "text-gray-300 hover:bg-gray-800 hover:text-white",
            "group flex items-center rounded-md px-2 py-3 text-sm font-medium"
          )}
        >
          <Settings
            className={cn(
              pathname === "/admin/setari" ? "text-white" : "text-gray-400 group-hover:text-white",
              "mr-3 h-5 w-5 flex-shrink-0"
            )}
            aria-hidden="true"
          />
          Setări Sistem
        </Link>
      </div>
    </div>
  )
}
