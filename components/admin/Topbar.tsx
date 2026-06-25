import { Search, Bell } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 z-10 flex items-center justify-between px-8 shadow-sm">
      {/* Left side: Badge */}
      <div className="flex items-center">
        <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 font-bold tracking-wider text-[10px] uppercase py-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse" />
          DB CONECTAT
        </Badge>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Caută comandă, client..."
            className="w-full pl-9 bg-gray-50/50 border-gray-200 focus-visible:ring-emerald-500/20 rounded-xl h-10"
          />
        </div>
      </div>

      {/* Right side: Notifications and Profile */}
      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-gray-700 leading-none">Tatiana</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">Lead Dispecerat</span>
          </div>
          <Avatar className="w-10 h-10 border border-gray-100 shadow-sm">
            <AvatarImage src="/placeholder-user.jpg" alt="Tatiana" />
            <AvatarFallback className="bg-emerald-100 text-emerald-700 font-bold">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
