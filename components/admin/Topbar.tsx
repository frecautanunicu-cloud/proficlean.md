import { Search, Bell } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
      {/* Left side */}
      <div className="flex items-center">
        <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 shadow-sm font-medium">
          [ DB CONECTAT ]
        </Badge>
      </div>

      {/* Center - Search */}
      <div className="flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-md relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Caută comandă, client..."
            className="w-full bg-gray-50/50 pl-9 border-gray-200 focus-visible:ring-emerald-500 rounded-full h-9"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-6">
        <button className="relative text-gray-500 hover:text-gray-700 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 ring-2 ring-white">
            <span className="sr-only">Notificări noi</span>
          </span>
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium leading-none text-gray-900">Tatiana</p>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">LEAD DISPECERAT</p>
          </div>
          <Avatar className="h-9 w-9 border border-gray-100">
            <AvatarImage src="" alt="Tatiana" />
            <AvatarFallback className="bg-emerald-100 text-emerald-700 font-medium">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
