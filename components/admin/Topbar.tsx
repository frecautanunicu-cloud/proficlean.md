import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Topbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm px-6 h-16 flex items-center justify-between">
      {/* Left */}
      <div className="flex items-center">
        <div className="bg-green-100 text-green-700 font-bold text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          [ DB CONECTAT ]
        </div>
      </div>

      {/* Center */}
      <div className="flex-1 max-w-lg mx-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Caută comandă, client sau telefon..."
            className="w-full bg-gray-50 border border-gray-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer hover:bg-gray-50 p-2 rounded-full transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </div>

        <div className="flex items-center gap-3 border-l border-gray-200 pl-6 cursor-pointer hover:bg-gray-50 p-1.5 pr-3 rounded-full transition-colors">
          <Avatar className="w-8 h-8">
            <AvatarImage src="/placeholder-user.jpg" alt="User" />
            <AvatarFallback className="bg-cyan-100 text-cyan-700 font-bold">T</AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-bold text-gray-800 leading-none">Tatiana</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-0.5">LEAD DISPECERAT</p>
          </div>
        </div>
      </div>
    </header>
  );
}
