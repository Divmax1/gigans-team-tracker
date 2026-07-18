"use client"

import React, { useState } from "react"
import { WorkspaceMember, User } from "@prisma/client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Flame, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface LeaderboardClientProps {
  members: (WorkspaceMember & { user: User })[]
  currentUserId?: string
}

const medalConfig = [
  { medal: '🥇', bg: 'from-yellow-500/20 to-yellow-500/5', border: 'border-yellow-500/30', text: 'text-yellow-600' },
  { medal: '🥈', bg: 'from-slate-400/20 to-slate-400/5',  border: 'border-slate-400/30',  text: 'text-slate-500' },
  { medal: '🥉', bg: 'from-amber-700/20 to-amber-700/5',  border: 'border-amber-700/30',  text: 'text-amber-700' },
]

function RankRow({
  member, rank, metric, isCurrentUser,
}: {
  member: WorkspaceMember & { user: User }
  rank: number
  metric: number
  isCurrentUser?: boolean
}) {
  const initials = member.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  const top3 = rank <= 3
  const m = top3 ? medalConfig[rank - 1] : null

  return (
    <div className={cn(
      "flex items-center gap-4 px-4 py-3.5 rounded-xl border transition-all",
      isCurrentUser ? "border-primary/30 bg-primary/5" : "border-border/50 bg-card hover:bg-muted/30",
      top3 && m ? `bg-gradient-to-r ${m.bg} ${m.border}` : ""
    )}>
      {/* Rank */}
      <div className="w-8 shrink-0 text-center">
        {top3 && m ? (
          <span className="text-xl">{m.medal}</span>
        ) : (
          <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
        )}
      </div>

      {/* Avatar */}
      <Avatar className={cn("h-9 w-9 border-2 shrink-0", top3 && m ? m.border : "border-muted")}>
        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(member.user.name)}&backgroundColor=2563eb&textColor=ffffff`} />
        <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">{initials}</AvatarFallback>
      </Avatar>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <p className={cn("font-semibold text-sm truncate", isCurrentUser && "text-primary")}>
          {member.user.name}
          {isCurrentUser && <span className="text-xs text-muted-foreground font-normal ml-1">(you)</span>}
        </p>
        <p className="text-[11px] text-muted-foreground truncate">Level {member.level}</p>
      </div>

      {/* Value */}
      <div className="text-right shrink-0">
        <p className={cn("text-sm font-bold tabular-nums", top3 && m ? m.text : "")}>{metric.toLocaleString()}</p>
      </div>
    </div>
  )
}

function Podium({ members }: { members: (WorkspaceMember & { user: User })[] }) {
  const [first, second, third] = members
  if (!first) return null

  const PodiumSlot = ({ member, pos, height, medal }: {
    member?: WorkspaceMember & { user: User }
    pos: number; height: string; medal: string
  }) => {
    if (!member) return <div className="flex-1" />
    const initials = member.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    return (
      <div className="flex-1 flex flex-col items-center gap-2">
        <span className="text-2xl">{medal}</span>
        <Avatar className="h-12 w-12 border-2 border-muted shadow-lg">
          <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(member.user.name)}&backgroundColor=2563eb&textColor=ffffff`} />
          <AvatarFallback className="bg-primary text-primary-foreground font-bold text-sm">{initials}</AvatarFallback>
        </Avatar>
        <p className="text-xs font-semibold text-center max-w-[80px] truncate">{member.user.name.split(' ')[0]}</p>
        <p className="text-sm font-bold text-primary">{member.xp.toLocaleString()}</p>
        <div
          className={cn(
            "w-full rounded-t-xl flex items-start justify-center pt-2",
            pos === 1 ? "bg-yellow-500/20" : pos === 2 ? "bg-slate-400/15" : "bg-amber-700/15"
          )}
          style={{ height }}
        >
          <span className="text-sm font-black text-muted-foreground">#{pos}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-end gap-2 px-4 pb-0 h-48 mt-4">
      <PodiumSlot member={second} pos={2} height="60%" medal="🥈" />
      <PodiumSlot member={first}  pos={1} height="100%" medal="🥇" />
      <PodiumSlot member={third}  pos={3} height="45%" medal="🥉" />
    </div>
  )
}

export function LeaderboardClient({ members, currentUserId }: LeaderboardClientProps) {
  const byXP    = [...members].sort((a, b) => b.xp - a.xp)
  const byStreak = [...members].sort((a, b) => b.currentStreak - a.currentStreak)

  return (
    <div className="min-h-full bg-background">
      <div className="border-b bg-card/50">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-heading font-black tracking-tight flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-500" />
            Leaderboards
          </h1>
          <p className="text-muted-foreground mt-1">See how you stack up against your team.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        <Tabs defaultValue="xp">
          <TabsList className="grid grid-cols-2 w-full max-w-sm mb-8">
            <TabsTrigger value="xp" className="gap-2">
              <Trophy className="w-3.5 h-3.5" /> XP Ranking
            </TabsTrigger>
            <TabsTrigger value="streak" className="gap-2">
              <Flame className="w-3.5 h-3.5" /> Streak
            </TabsTrigger>
          </TabsList>

          <TabsContent value="xp" className="space-y-6">
            {/* Podium for top 3 */}
            {byXP.length >= 2 && (
              <Card className="overflow-hidden">
                <Podium members={byXP} />
              </Card>
            )}
            {/* Full rankings */}
            <div className="space-y-2">
              {byXP.map((m, i) => (
                <RankRow
                  key={m.id}
                  member={m}
                  rank={i + 1}
                  metric={m.xp}
                  isCurrentUser={m.userId === currentUserId}
                />
              ))}
              {byXP.length === 0 && (
                <div className="py-16 text-center border rounded-2xl border-dashed">
                  <div className="text-4xl mb-3">🏆</div>
                  <p className="font-semibold">No members yet</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="streak" className="space-y-2">
            {byStreak.map((m, i) => (
              <RankRow
                key={m.id}
                member={m}
                rank={i + 1}
                metric={m.currentStreak}
                isCurrentUser={m.userId === currentUserId}
              />
            ))}
            {byStreak.length === 0 && (
              <div className="py-16 text-center border rounded-2xl border-dashed">
                <div className="text-4xl mb-3">🔥</div>
                <p className="font-semibold">No streaks yet</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
