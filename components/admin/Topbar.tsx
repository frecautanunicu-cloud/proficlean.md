"use client";

import { Search, Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function Topbar() {
  return (
    <div className="h-16 bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left */}
      <div className="flex items-center gap-4">
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 hover:text-green-800 border-green-200 shadow-none font-semibold px-3">
          [ DB CONECTAT ]
        </Badge>
      </div>

      {/* Center */}
      <div className="flex-1 max-w-xl mx-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-slate-400 focus:border-slate-400 sm:text-sm transition-colors"
            placeholder="Caută comandă, client, adresă..."
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        <button className="relative text-gray-400 hover:text-gray-500 transition-colors">
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          <Bell className="h-6 w-6" />
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 leading-none">Tatiana</p>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">LEAD DISPECERAT</p>
          </div>
          <Avatar className="h-10 w-10 border border-gray-200">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-emerald-100 text-emerald-700 font-bold">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
