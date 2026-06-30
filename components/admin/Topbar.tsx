import { Search, Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Topbar() {
  return (
    <div className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 fixed top-0 right-0 left-64 z-40 flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center">
        <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 font-bold px-3 py-1">
          <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
          [ DB CONECTAT ]
        </Badge>
      </div>

      <div className="flex-1 max-w-xl mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Caută comenzi, clienți, telefoane..."
            className="w-full pl-10 bg-gray-50 border-gray-200 rounded-full h-10 focus-visible:ring-emerald-500/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-500 hover:text-gray-900 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>

        <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 leading-none">Tatiana</p>
            <p className="text-[10px] font-medium text-gray-500 mt-1">LEAD DISPECERAT</p>
          </div>
          <Avatar className="w-10 h-10 border-2 border-white shadow-sm ring-1 ring-gray-100">
            <AvatarImage src="/placeholder-avatar.jpg" />
            <AvatarFallback className="bg-emerald-100 text-emerald-700 font-bold">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
