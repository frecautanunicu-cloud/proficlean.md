import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 z-10 flex items-center justify-between px-6 shadow-sm">
      {/* Left: DB Status Badge */}
      <div className="flex items-center">
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 font-bold tracking-wide">
          <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
          DB CONECTAT
        </Badge>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-md mx-6">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Caută comenzi, clienți..."
            className="w-full bg-gray-50 border-transparent focus:bg-white pl-9 h-9 text-sm rounded-full"
          />
        </div>
      </div>

      {/* Right: Notifications & Profile */}
      <div className="flex items-center gap-6">
        <button className="relative text-gray-500 hover:text-gray-700 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 leading-none">Tatiana</p>
            <p className="text-[10px] font-medium text-gray-500 mt-1">LEAD DISPECERAT</p>
          </div>
          <Avatar className="h-9 w-9 border border-gray-200">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
