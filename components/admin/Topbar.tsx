import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-40 px-6 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 font-medium px-2.5 py-0.5 shadow-none">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
          DB CONECTAT
        </Badge>
      </div>

      <div className="flex-1 max-w-md mx-8 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Caută comenzi, clienți..."
            className="w-full pl-9 bg-gray-50 border-transparent focus-visible:ring-1 focus-visible:ring-gray-200 focus-visible:bg-white h-9 text-sm rounded-full transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative text-gray-500 hover:text-gray-700 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-6 w-px bg-gray-200"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-900 leading-none mb-1">Tatiana</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">LEAD DISPECERAT</p>
          </div>
          <Avatar className="h-9 w-9 border border-gray-200">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-green-100 text-green-700 font-medium">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
