import { Search, Bell, Database } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-40 shadow-sm">
      <div className="flex items-center">
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100 shadow-sm">
          <Database className="w-4 h-4" />
          <span className="text-[11px] font-bold tracking-wider uppercase">DB Conectat</span>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-8 relative">
        <div className="relative flex items-center w-full">
          <Search className="absolute left-3 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Caută comenzi, clienți, telefoane..."
            className="w-full pl-9 bg-gray-100/50 border-gray-200/60 focus-visible:ring-gray-300 h-10 rounded-xl text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-gray-800">Tatiana</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">LEAD DISPECERAT</p>
          </div>
          <Avatar className="h-10 w-10 border-2 border-gray-100 shadow-sm">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-cyan-100 text-cyan-700 font-bold">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
