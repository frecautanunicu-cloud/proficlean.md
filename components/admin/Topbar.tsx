"use client";

import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 z-40 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center">
        <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-md text-xs font-bold border border-emerald-100 tracking-wider">
          [ DB CONECTAT ]
        </div>
      </div>

      <div className="flex-1 max-w-md mx-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Caută comandă, client, telefon..."
            className="w-full pl-9 h-9 bg-gray-50 border-gray-200 text-sm focus-visible:ring-1 focus-visible:ring-gray-300 focus-visible:border-gray-300"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-gray-200 pl-5">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 leading-none">Tatiana</p>
            <p className="text-[10px] font-bold text-gray-500 mt-1 uppercase tracking-wider">LEAD DISPECERAT</p>
          </div>
          <Avatar className="h-9 w-9 border border-gray-200">
            <AvatarImage src="/placeholder-user.jpg" alt="Avatar" />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">T</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
