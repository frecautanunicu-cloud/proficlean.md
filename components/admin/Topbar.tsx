import { Search, Bell } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left side: Status Badge */}
      <div>
        <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 font-bold px-3 py-1">
          [ DB CONECTAT ]
        </Badge>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-md mx-6 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Caută comenzi, clienți..."
            className="w-full pl-9 bg-gray-50 border-gray-200 h-9 rounded-full focus-visible:ring-emerald-500/20"
          />
        </div>
      </div>

      {/* Right side: Notifications and Profile */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="h-5 w-5" />
          {/* Red dot alert */}
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        <div className="h-8 w-[1px] bg-gray-200 mx-2 hidden sm:block"></div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-bold text-gray-900">Tatiana</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">LEAD DISPECERAT</span>
          </div>
          <Avatar className="h-9 w-9 border border-gray-200">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-emerald-100 text-emerald-700 font-bold">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
