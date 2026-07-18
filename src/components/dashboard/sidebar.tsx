"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard, Zap, Users, Trophy,
  BarChart3, Settings, Shield, BookOpen, Briefcase,
  ChevronLeft, ChevronRight,
} from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/mission", label: "Daily Mission", icon: Zap, pulse: true },
  { href: "/dashboard/team", label: "Team", icon: Users },
  { href: "/dashboard/leaderboards", label: "Leaderboards", icon: Trophy },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/knowledge-base", label: "Knowledge Base", icon: BookOpen },
  { href: "/dashboard/leader-toolkit", label: "Leader Toolkit", icon: Briefcase },
  { href: "/dashboard/admin", label: "Admin", icon: Shield },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r bg-card/80 backdrop-blur-sm transition-all duration-300 ease-in-out shrink-0 shadow-[1px_0_0_0_hsl(var(--border))]",
        collapsed ? "w-[60px]" : "w-[220px]"
      )}
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center h-14 border-b gap-3 transition-all",
        collapsed ? "px-0 justify-center" : "px-4"
      )}>
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0 shadow-sm shadow-primary/30">
          <span className="text-white font-bold text-sm font-heading">G</span>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <span className="font-heading font-bold text-[15px] tracking-tight whitespace-nowrap">Gigans OS</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href)
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                "group relative flex items-center gap-2.5 rounded-lg text-sm font-medium transition-all duration-150 outline-none",
                collapsed ? "px-0 py-2.5 justify-center" : "px-3 py-2.5",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
              )}
            >
              {/* Active indicator bar */}
              {isActive && !collapsed && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-white/60 rounded-r-full" />
              )}

              <Icon className={cn(
                "shrink-0 transition-transform duration-150",
                collapsed ? "w-5 h-5" : "w-4 h-4",
                !isActive && "group-hover:scale-110"
              )} />

              {!collapsed && (
                <span className="truncate flex-1">{item.label}</span>
              )}

              {!collapsed && item.pulse && !isActive && (
                <span className="ml-auto flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              )}

              {/* Tooltip on collapsed */}
              {collapsed && (
                <div className="absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-popover border shadow-lg text-foreground text-xs font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                  {item.label}
                </div>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Version tag */}
      {!collapsed && (
        <div className="px-4 pb-3 pt-1 border-t">
          <p className="text-[10px] text-muted-foreground/50 font-medium uppercase tracking-widest">v1.0 RC</p>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[52px] z-20 flex items-center justify-center w-6 h-6 rounded-full border bg-card shadow-md text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed
          ? <ChevronRight className="w-3 h-3" />
          : <ChevronLeft className="w-3 h-3" />
        }
      </button>
    </aside>
  )
}
