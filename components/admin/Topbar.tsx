import { Bell, Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      {/* DB Badge */}
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex items-center">
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100/80 border-emerald-200 font-semibold text-[10px] tracking-wider py-1 px-2.5">
            [ DB CONECTAT ]
          </Badge>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-md relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Caută comandă..."
            className="w-full bg-gray-50/50 border-gray-200 pl-9 h-9 text-sm focus-visible:ring-emerald-500 rounded-full"
          />
        </div>
      </div>

      {/* Right side icons & Profile */}
      <div className="flex flex-1 items-center justify-end gap-x-4 lg:gap-x-6">
        <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 relative">
          <span className="sr-only">View notifications</span>
          <Bell className="h-5 w-5" aria-hidden="true" />
          <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

        <div className="flex items-center gap-x-3">
          <div className="hidden lg:flex lg:flex-col lg:items-end">
            <span className="text-sm font-semibold leading-6 text-gray-900" aria-hidden="true">
              Tatiana
            </span>
            <span className="text-[10px] font-medium leading-4 text-gray-500 tracking-wider uppercase">
              LEAD DISPECERAT
            </span>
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
