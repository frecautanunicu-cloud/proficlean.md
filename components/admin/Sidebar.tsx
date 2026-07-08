"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, PlusCircle, Archive, Calendar, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Comandă Nouă', href: '/admin/comanda-noua', icon: PlusCircle, isPrimary: true },
  { name: 'Arhivă & Contracte', href: '/admin/arhiva', icon: Archive },
  { name: 'Calendar Echipe', href: '/admin/calendar', icon: Calendar },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-full hidden md:flex shrink-0">
      <div className="p-6">
        <h1 className="text-2xl font-black text-white tracking-tight">ProfiClean<span className="text-emerald-400">.md</span></h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href

          if (item.isPrimary) {
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl mt-4 mb-6 transition-all",
                  "bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow-sm"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            )
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                isActive
                  ? "bg-slate-800 text-emerald-400"
                  : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-emerald-400" : "text-slate-400")} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-auto">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
            pathname === '/admin/setari'
              ? "bg-slate-800 text-emerald-400"
              : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
          )}
        >
          <Settings className="w-5 h-5 text-slate-400" />
          Setări Sistem
        </Link>
      </div>
    </div>
  )
}
