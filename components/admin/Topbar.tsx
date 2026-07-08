"use client"

import React from 'react'
import { Search, Bell } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function Topbar() {
  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200 shadow-sm px-6 h-16 flex items-center justify-between shrink-0">

      {/* Left: DB Connected Badge */}
      <div className="flex items-center">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-lg">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold text-emerald-700 tracking-wider">DB CONECTAT</span>
        </div>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative flex items-center w-full">
          <Search className="absolute left-3 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Caută comenzi, clienți, adrese..."
            className="pl-9 bg-gray-50 border-transparent focus:bg-white h-9 rounded-full text-sm"
          />
        </div>
      </div>

      {/* Right: Notifications & Profile */}
      <div className="flex items-center gap-6">
        <button className="relative text-gray-500 hover:text-gray-700 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 leading-none">Tatiana</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-1">LEAD DISPECERAT</p>
          </div>
          <Avatar className="h-9 w-9 border border-gray-200">
            <AvatarImage src="/placeholder-avatar.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-emerald-100 text-emerald-700 font-bold">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>

    </header>
  )
}
