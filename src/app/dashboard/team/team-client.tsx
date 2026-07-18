"use client"

import React, { useState } from "react"
import { WorkspaceMember, User, CoachingNote } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Users, Award, Zap, Crown, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface TeamClientProps {
  members: (WorkspaceMember & { user: User; coachingNotes: CoachingNote[] })[]
}

const roleConfig = {
  ADMIN:  { label: 'Admin',  color: 'bg-red-500/10 text-red-600 border-red-500/20' },
  LEADER: { label: 'Leader', color: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
  MEMBER: { label: 'Member', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
}

export function TeamClient({ members }: TeamClientProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filtered = members.filter(m =>
    m.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalXP = members.reduce((a, m) => a + m.xp, 0)
  const activeStreaks = members.filter(m => m.currentStreak > 0).length
  const topMember = members.reduce((top, m) => m.xp > top.xp ? m : top, members[0])

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="border-b bg-card/50">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-heading font-black tracking-tight">Team</h1>
          <p className="text-muted-foreground mt-1">Manage and celebrate your workspace members.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Members', value: members.length, icon: Users, color: 'text-primary bg-primary/10' },
            { label: 'Team XP', value: totalXP.toLocaleString(), icon: Award, color: 'text-accent bg-accent/10' },
            { label: 'Active Streaks', value: activeStreaks, icon: Zap, color: 'text-orange-500 bg-orange-500/10' },
          ].map(s => (
            <Card key={s.label} className="card-hover">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", s.color)}>
                  <s.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-heading font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-0.5">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search members..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="pl-10 h-10 bg-muted/40 border-border/50 focus:bg-background"
          />
        </div>

        {/* Member Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((member, i) => {
            const initials = member.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
            const role = roleConfig[member.role]
            const isTop = topMember && member.id === topMember.id

            return (
              <Card key={member.id} className={cn("card-hover relative overflow-hidden", isTop && "border-yellow-500/30")}>
                {isTop && (
                  <div className="absolute top-3 right-3">
                    <Crown className="w-4 h-4 text-yellow-500" />
                  </div>
                )}
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-14 w-14 border-2 border-muted shrink-0">
                      <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(member.user.name)}&backgroundColor=2563eb&textColor=ffffff`} />
                      <AvatarFallback className="bg-primary text-primary-foreground font-bold">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base truncate">{member.user.name}</h3>
                      <p className="text-xs text-muted-foreground truncate">{member.user.email}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className={cn("text-[10px] px-2 py-0.5 font-semibold", role.color)}>
                          {role.label}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-sm font-bold">{member.xp.toLocaleString()}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide mt-0.5">XP</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold">Lv {member.level}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide mt-0.5">Level</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold flex items-center justify-center gap-0.5">
                        🔥 {member.currentStreak}
                      </p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide mt-0.5">Streak</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}

          {filtered.length === 0 && (
            <div className="col-span-full py-16 text-center border rounded-2xl border-dashed bg-muted/20">
              <div className="text-4xl mb-3">🔍</div>
              <p className="font-semibold">No members found</p>
              <p className="text-sm text-muted-foreground mt-1">Try a different search term</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
