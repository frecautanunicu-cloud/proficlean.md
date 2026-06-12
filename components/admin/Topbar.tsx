import { Search, Bell } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Topbar() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      {/* Left: DB Status Badge */}
      <div className="flex flex-1 items-center gap-x-4 lg:gap-x-6">
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 font-medium tracking-wide">
          [ DB CONECTAT ]
        </Badge>
      </div>

      {/* Center: Search Bar */}
      <div className="flex flex-1 items-center justify-center">
        <div className="relative w-full max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
          </div>
          <Input
            id="search"
            className="block w-full rounded-md border-0 bg-gray-100 py-1.5 pl-10 pr-3 text-gray-900 ring-1 ring-inset ring-transparent focus:bg-white focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
            placeholder="Căutare..."
            type="search"
            name="search"
          />
        </div>
      </div>

      {/* Right: Notifications & Profile */}
      <div className="flex flex-1 items-center justify-end gap-x-4 lg:gap-x-6">
        <Button variant="ghost" size="icon" className="relative text-gray-400 hover:text-gray-500">
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 border-2 border-white" />
          <span className="sr-only">View notifications</span>
          <Bell className="h-6 w-6" aria-hidden="true" />
        </Button>

        {/* Separator */}
        <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

        {/* Profile */}
        <div className="flex items-center gap-x-4">
          <Avatar className="h-8 w-8 bg-primary/10">
            <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
            <AvatarFallback className="bg-primary/20 text-primary font-bold">TA</AvatarFallback>
          </Avatar>
          <div className="hidden lg:flex lg:flex-col lg:items-start lg:justify-center">
            <span className="text-sm font-semibold leading-none text-gray-900" aria-hidden="true">
              Tatiana
            </span>
            <span className="text-[10px] font-medium leading-none text-gray-500 mt-1" aria-hidden="true">
              LEAD DISPECERAT
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
