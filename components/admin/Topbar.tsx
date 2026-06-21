"use client";

import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <div className="sticky top-0 z-40 flex h-16 w-full items-center justify-between bg-white px-6 shadow-sm border-b border-gray-100">
      {/* Left side - DB Status */}
      <div className="flex items-center">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-bold text-green-700 tracking-wider">
            [ DB CONECTAT ]
          </span>
        </div>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-xl mx-8">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
          </div>
          <Input
            type="text"
            placeholder="Caută comenzi, clienți, telefoane..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-transparent hover:bg-gray-100 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all rounded-xl h-10 text-sm"
          />
        </div>
      </div>

      {/* Right side - Notifications & Profile */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-gray-900">Tatiana</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Lead Dispecerat</span>
          </div>
          <Avatar className="h-10 w-10 border-2 border-gray-100">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">T</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
