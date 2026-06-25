'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  PlusCircle,
  Archive,
  CalendarDays,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      title: 'Dashboard',
      href: '/admin/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'Comandă Nouă',
      href: '/admin/comanda-noua',
      icon: PlusCircle,
      isButton: true,
    },
    {
      title: 'Arhivă & Contracte',
      href: '/admin/arhiva',
      icon: Archive,
    },
    {
      title: 'Calendar Echipe',
      href: '/admin/calendar',
      icon: CalendarDays,
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed top-0 left-0">
      {/* Logo Area */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white tracking-tight">ProfiClean.md</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          if (item.isButton) {
            return (
              <Link key={item.href} href={item.href} className="block mt-4 mb-4">
                <Button
                  className={cn(
                    "w-full justify-start gap-3 bg-emerald-600 hover:bg-emerald-700 text-white border-0 shadow-md h-12 rounded-xl font-medium",
                    isActive && "bg-emerald-700 ring-2 ring-emerald-500 ring-offset-2 ring-offset-slate-900"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.title}
                </Button>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                isActive
                  ? "bg-slate-800 text-emerald-400 font-medium"
                  : "hover:bg-slate-800/50 hover:text-slate-100"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-emerald-400" : "text-slate-400")} />
              {item.title}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Area */}
      <div className="p-4 mt-auto">
        <Link
          href="/admin/setari"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
            pathname === '/admin/setari'
              ? "bg-slate-800 text-emerald-400 font-medium"
              : "hover:bg-slate-800/50 hover:text-slate-100"
          )}
        >
          <Settings className={cn("w-5 h-5", pathname === '/admin/setari' ? "text-emerald-400" : "text-slate-400")} />
          Setări Sistem
        </Link>
      </div>
    </aside>
  );
}
