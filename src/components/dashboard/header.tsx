"use client"

import { logout } from "@/app/login/actions"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { Settings, LogOut, Zap, Flame, Star } from "lucide-react"

interface DashboardHeaderProps {
  userName: string
  userEmail: string
  xp: number
  level: number
  streak: number
}

export function DashboardHeader({ userName, userEmail, xp, level, streak }: DashboardHeaderProps) {
  const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <header className="h-14 border-b bg-card/80 backdrop-blur-sm flex items-center justify-between px-5 shrink-0">
      {/* Left — quick stats strip */}
      <div className="flex items-center gap-5 text-sm">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-primary/10 flex items-center justify-center">
            <Star className="w-3 h-3 text-primary" />
          </div>
          <span className="font-semibold text-foreground">{xp.toLocaleString()}</span>
          <span className="text-muted-foreground text-xs">XP</span>
        </div>

        <div className="h-4 w-px bg-border" />

        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-accent/10 flex items-center justify-center">
            <Zap className="w-3 h-3 text-accent" />
          </div>
          <span className="font-semibold text-foreground">Lv {level}</span>
        </div>

        <div className="h-4 w-px bg-border" />

        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-orange-500/10 flex items-center justify-center">
            <Flame className="w-3 h-3 text-orange-500" />
          </div>
          <span className="font-semibold text-foreground">{streak}</span>
          <span className="text-muted-foreground text-xs">day streak</span>
        </div>
      </div>

      {/* Right — user menu */}
      <div className="flex items-center gap-2">
        <Link href="/dashboard/mission">
          <Button size="sm" className="h-8 gap-1.5 font-semibold text-xs shadow-sm shadow-primary/20 hidden sm:flex">
            <Zap className="w-3.5 h-3.5" />
            Daily Mission
          </Button>
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted transition-colors outline-none">
              <Avatar className="w-7 h-7 border">
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(userName)}&backgroundColor=2563eb&textColor=ffffff`} />
                <AvatarFallback className="text-[11px] bg-primary text-primary-foreground">{initials}</AvatarFallback>
              </Avatar>
              <div className="text-left hidden sm:block">
                <p className="text-[13px] font-semibold leading-none">{userName.split(' ')[0]}</p>
              </div>
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-52">
            <div className="px-3 py-2 border-b">
              <p className="text-sm font-semibold">{userName}</p>
              <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
            </div>
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings" className="flex items-center gap-2 cursor-pointer">
                <Settings className="w-4 h-4 text-muted-foreground" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <form action={logout} className="w-full">
                <button type="submit" className="flex items-center gap-2 w-full text-destructive text-sm">
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </form>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
