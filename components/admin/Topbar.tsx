"use client";

import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-100 shadow-[0_4px_20px_-15px_rgba(0,0,0,0.1)] sticky top-0 z-40 flex items-center justify-between px-6">

      {/* Left: DB Status */}
      <div className="flex items-center">
        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 font-bold px-3 py-1 gap-1.5 rounded-lg shadow-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          [ DB CONECTAT ]
        </Badge>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-md mx-6">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border-transparent rounded-full leading-5 bg-gray-100/80 text-gray-900 placeholder-gray-500 focus:outline-none focus:bg-white focus:border-gray-300 focus:ring-4 focus:ring-primary/10 transition-all sm:text-sm"
            placeholder="Caută client, nr. telefon sau ID comandă..."
          />
        </div>
      </div>

      {/* Right: Notifications & Profile */}
      <div className="flex items-center gap-6">

        {/* Notification Bell */}
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 block w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        <div className="h-6 w-px bg-gray-200"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">Tatiana</p>
            <p className="text-[10px] font-bold text-gray-500 tracking-wider">LEAD DISPECERAT</p>
          </div>
          <Avatar className="h-9 w-9 border-2 border-transparent group-hover:border-primary transition-all">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">T</AvatarFallback>
          </Avatar>
        </div>

      </div>
    </header>
  );
}