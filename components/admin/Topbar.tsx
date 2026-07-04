import { Search, Bell } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-6 sm:px-6 lg:px-8">
      {/* DB Status Badge */}
      <div className="flex flex-1">
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1.5 py-1 px-3">
          <div className="h-1.5 w-1.5 rounded-full bg-green-600 animate-pulse" />
          [ DB CONECTAT ]
        </Badge>
      </div>

      {/* Search Bar */}
      <div className="flex-1 flex justify-center max-w-md w-full">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Caută comandă..."
            className="w-full appearance-none bg-gray-50 pl-9 border-gray-200 shadow-none h-9 text-sm focus-visible:ring-1 focus-visible:ring-gray-300 rounded-lg"
          />
        </div>
      </div>

      {/* Right Side: Notifications & Profile */}
      <div className="flex flex-1 items-center justify-end gap-4">
        <button className="relative rounded-full p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors">
          <span className="sr-only">Vezi notificări</span>
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
          <div className="hidden flex-col items-end sm:flex">
            <span className="text-sm font-semibold text-gray-900">Tatiana</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
              LEAD DISPECERAT
            </span>
          </div>
          <Avatar className="h-9 w-9 border border-gray-200">
            <AvatarImage src="/placeholder-user.jpg" alt="Avatar" />
            <AvatarFallback className="bg-blue-100 text-blue-700 font-bold">T</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
