"use client"

import { Search, Bell } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b bg-white px-6 shadow-sm">
      {/* Left section */}
      <div className="flex items-center">
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 font-bold tracking-wide">
          <span className="mr-1.5 flex h-2 w-2 rounded-full bg-green-600"></span>
          DB CONECTAT
        </Badge>
      </div>

      {/* Center section */}
      <div className="flex max-w-md flex-1 items-center px-6">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Caută comandă, client, număr..."
            className="w-full bg-gray-50/50 pl-9 border-gray-200 focus-visible:ring-1 focus-visible:ring-gray-300"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-red-600 ring-2 ring-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 border-l border-gray-200">
          <div className="flex flex-col text-right hidden sm:flex">
            <span className="text-sm font-semibold text-gray-900 leading-none">Tatiana</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase mt-1">LEAD DISPECERAT</span>
          </div>
          <Avatar className="h-9 w-9 border border-gray-200">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-green-600/10 text-green-700 font-semibold">T</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
