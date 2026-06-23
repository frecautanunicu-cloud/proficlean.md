import { Search, Bell } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      {/* Left: DB Connection Badge */}
      <div className="flex flex-1">
        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 font-medium">
          [ DB CONECTAT ]
        </Badge>
      </div>

      {/* Center: Search Bar */}
      <div className="flex flex-1 justify-center max-w-md">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
          </div>
          <Input
            id="search-field"
            className="block h-9 w-full rounded-md border-0 bg-gray-50 py-1.5 pl-10 pr-3 text-gray-900 ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6"
            placeholder="Căutare..."
            type="search"
            name="search"
          />
        </div>
      </div>

      {/* Right: Notifications and User Profile */}
      <div className="flex flex-1 items-center justify-end gap-x-4 lg:gap-x-6">
        <Button variant="ghost" size="icon" className="relative text-gray-400 hover:text-gray-500">
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-600 ring-2 ring-white" />
          <span className="sr-only">View notifications</span>
          <Bell className="h-5 w-5" aria-hidden="true" />
        </Button>

        {/* Separator */}
        <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

        {/* Profile dropdown */}
        <div className="flex items-center gap-x-4">
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium leading-6 text-gray-900">Tatiana</span>
            <span className="text-xs font-normal leading-4 text-gray-500">LEAD DISPECERAT</span>
          </div>
          <Avatar className="h-9 w-9 bg-gray-50">
            <AvatarImage src="/placeholder-user.jpg" alt="User avatar" />
            <AvatarFallback className="bg-gray-200 text-gray-600 font-medium">TA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
