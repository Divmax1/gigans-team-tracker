"use client"

import React, { useMemo } from "react"
import { WorkspaceMember, DailyMission, ActivityEntry, ActivityDefinition, User } from "@prisma/client"
import Link from "next/link"
import { ContributionCalendar } from "@/components/dashboard/contribution-calendar"
import { CircularProgress } from "@/components/ui/circular-progress"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Zap, Flame, Trophy, Target, TrendingUp,
  Star, CheckCircle2, ArrowRight, Activity,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { OnboardingWidget } from "@/components/dashboard/onboarding-widget"

type MissionWithEntries = DailyMission & {
  entries: (ActivityEntry & { activityDefinition: ActivityDefinition })[]
}

interface Task {
  id: string
  title: string
  description: string | null
}

interface DashboardClientProps {
  member: WorkspaceMember & { user: User }
  missions: MissionWithEntries[]
  onboardingTasks: Task[]
  completedTaskIds: string[]
}

function greeting(name: string) {
  const h = new Date().getHours()
  const first = name.split(' ')[0]
  if (h < 12) return `Good morning, ${first}`
  if (h < 17) return `Good afternoon, ${first}`
  return `Good evening, ${first}`
}

function motivationLine(streak: number, todayDone: boolean) {
  if (todayDone) return "Mission complete. Rest well — you earned it."
  if (streak >= 30) return "30+ days of excellence. Don't stop now."
  if (streak >= 7) return "One week streak. Keep the momentum."
  if (streak >= 1) return "You showed up yesterday. Show up today."
  return "Start small. Stay consistent. Watch what happens."
}

export function DashboardClient({ member, missions, onboardingTasks, completedTaskIds }: DashboardClientProps) {
  const todayStr = useMemo(() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
  }, [])

  const todayMission = useMemo(
    () => missions.find(m => {
      const d = new Date(m.date)
      const ds = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
      return ds === todayStr
    }) ?? null,
    [missions, todayStr]
  )

  const todayScore   = todayMission?.dailyScore ?? 0
  const todayDone    = todayMission?.isCompleted ?? false
  const weeklyScore  = useMemo(() => missions.slice(0, 7).reduce((a, m) => a + m.dailyScore, 0), [missions])
  const monthlyScore = useMemo(() => missions.slice(0, 30).reduce((a, m) => a + m.dailyScore, 0), [missions])

  const contributionData = useMemo(() => missions.map(m => {
    const d = new Date(m.date)
    return {
      date: `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,
      score: m.dailyScore,
    }
  }), [missions])

  const last7 = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      const ds = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
      const found = missions.find(m => {
        const md = new Date(m.date)
        return `${md.getFullYear()}-${String(md.getMonth()+1).padStart(2,'0')}-${String(md.getDate()).padStart(2,'0')}` === ds
      })
      return { day: d.toLocaleDateString('en', { weekday: 'short' }), score: found?.dailyScore ?? 0, isToday: i === 6 }
    })
  }, [missions])

  const maxScore = Math.max(...last7.map(d => d.score), 1)
  const xpToNext = 1000 - (member.xp % 1000)
  const xpProgress = Math.min(((member.xp % 1000) / 1000) * 100, 100)

  return (
    <div className="min-h-full bg-background">
      {/* ── Hero Banner ─────────────────────────────────── */}
      <div className="relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-animated-gradient opacity-60" />
        <div className="relative max-w-7xl mx-auto px-6 py-10 md:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 animate-fade-up">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
              <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tight">
                {greeting(member.user.name)}
              </h1>
              <p className="text-base text-muted-foreground max-w-lg">
                {motivationLine(member.currentStreak, todayDone)}
              </p>
            </div>

            {/* Mission CTA */}
            {todayDone ? (
              <div className="flex items-center gap-2.5 px-5 py-3 rounded-xl bg-success/10 border border-success/20 text-success shrink-0">
                <CheckCircle2 className="w-5 h-5" />
                <div>
                  <p className="font-bold text-sm leading-none">Mission Complete</p>
                  <p className="text-xs mt-0.5 text-success/70">See you tomorrow</p>
                </div>
              </div>
            ) : (
              <Link href="/dashboard/mission" className="shrink-0">
                <Button size="lg" className="h-12 gap-2.5 font-bold text-base shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all">
                  <Zap className="w-5 h-5" />
                  Start Daily Mission
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <OnboardingWidget 
          tasks={onboardingTasks} 
          completedTaskIds={completedTaskIds} 
          memberId={member.id} 
        />

        {/* ── Stat Cards Row ───────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Today's Score", value: todayScore, icon: Target, color: "blue", suffix: "pts", highlight: !todayDone },
            { label: "Weekly Score", value: weeklyScore, icon: TrendingUp, color: "purple", suffix: "pts", highlight: false },
            { label: "Current Streak", value: member.currentStreak, icon: Flame, color: "orange", suffix: "days", highlight: member.currentStreak > 0 },
            { label: "Total XP", value: member.xp, icon: Star, color: "gold", suffix: `Lv${member.level}`, highlight: false },
          ].map((s, i) => (
            <StatCard key={i} {...s} />
          ))}
        </div>

        {/* ── Main Grid ────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6">
          {/* Left column */}
          <div className="space-y-6">

            {/* Active mission prompt */}
            {!todayDone ? (
              <Card className="overflow-hidden border-primary/25 shadow-lg shadow-primary/5">
                <div className="flex flex-col md:flex-row items-stretch">
                  <div className="bg-primary/5 border-r border-primary/10 p-6 flex items-center justify-center md:w-28 shrink-0">
                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <CardContent className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">Active</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      </div>
                      <h2 className="text-xl font-heading font-bold">Today&apos;s Mission awaits</h2>
                      <p className="text-sm text-muted-foreground mt-1">Log your activities, earn XP, extend your streak.</p>
                    </div>
                    <Link href="/dashboard/mission" className="shrink-0">
                      <Button className="gap-2 font-semibold">
                        Open Mission <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
            ) : (
              <Card className="border-success/20 bg-success/5">
                <CardContent className="p-6 flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-success/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-success" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-heading font-bold text-lg">Mission Accomplished 🎉</h2>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {todayScore} points today. Streak: {member.currentStreak} days.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Weekly chart */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">This Week</CardTitle>
                    <p className="text-3xl font-heading font-bold mt-1">{weeklyScore.toLocaleString()} <span className="text-base font-normal text-muted-foreground">pts</span></p>
                  </div>
                  <Badge variant="secondary" className="text-xs">{last7.filter(d => d.score > 0).length}/7 days active</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="flex items-end gap-1.5 h-24">
                  {last7.map((day) => {
                    const pct = maxScore > 0 ? (day.score / maxScore) * 100 : 0
                    return (
                      <div key={day.day} className="flex-1 flex flex-col items-center gap-1.5 group">
                        <span className="text-[10px] font-semibold text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                          {day.score > 0 ? day.score : ''}
                        </span>
                        <div className="w-full flex items-end" style={{ height: '80px' }}>
                          <div
                            className={cn(
                              "w-full rounded-t-md transition-all duration-500",
                              day.isToday
                                ? "bg-primary"
                                : pct > 0 ? "bg-primary/25" : "bg-muted/40"
                            )}
                            style={{ height: pct > 0 ? `${Math.max(pct, 10)}%` : '3px' }}
                          />
                        </div>
                        <span className={cn(
                          "text-[11px] font-medium",
                          day.isToday ? "text-primary" : "text-muted-foreground"
                        )}>{day.day}</span>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Contribution Calendar */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Activity History</CardTitle>
                <CardDescription>Performance contributions over the last year</CardDescription>
              </CardHeader>
              <CardContent>
                <ContributionCalendar data={contributionData} />
              </CardContent>
            </Card>
          </div>

          {/* Right column */}
          <div className="space-y-5">

            {/* XP & Level */}
            <Card>
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Level {member.level}</p>
                    <p className="text-3xl font-heading font-bold mt-1">{member.xp.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">XP</span></p>
                  </div>
                  <CircularProgress
                    value={member.xp % 1000}
                    max={1000}
                    size={68}
                    strokeWidth={5}
                    colorClass="text-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Level {member.level + 1} in {xpToNext.toLocaleString()} XP</span>
                    <span>{Math.round(xpProgress)}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-700"
                      style={{ width: `${xpProgress}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Streak */}
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0",
                    member.currentStreak >= 7 ? "bg-orange-500/10" : "bg-muted"
                  )}>
                    🔥
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Streak</p>
                    <p className="text-3xl font-heading font-bold mt-0.5">
                      {member.currentStreak} <span className="text-sm font-normal text-muted-foreground">days</span>
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">Personal Best</p>
                    <p className="font-bold mt-0.5 flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5 text-yellow-500" />
                      {member.longestStreak} days
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Monthly Score</p>
                    <p className="font-bold mt-0.5">{monthlyScore.toLocaleString()} pts</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent activity */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 pb-4">
                {(todayMission?.entries ?? []).length === 0 ? (
                  <div className="text-center py-6 space-y-2">
                    <div className="text-3xl">🎯</div>
                    <p className="text-sm text-muted-foreground">No activity logged yet today.</p>
                    <Link href="/dashboard/mission">
                      <Button variant="outline" size="sm" className="mt-1">Start Mission</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {(todayMission?.entries ?? []).slice(0, 5).map(entry => (
                      <div key={entry.id} className="flex items-center justify-between py-1.5 border-b border-muted/50 last:border-0">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-success" />
                          <span className="text-sm font-medium truncate max-w-[150px]">{entry.activityDefinition.name}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-muted-foreground">+{entry.pointsEarned}pts</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick links */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { href: '/dashboard/leaderboards', label: 'Leaderboard', emoji: '🏆' },
                { href: '/dashboard/analytics', label: 'Analytics', emoji: '📊' },
                { href: '/dashboard/team', label: 'Team', emoji: '👥' },
                { href: '/dashboard/admin', label: 'Admin', emoji: '⚙️' },
              ].map(({ href, label, emoji }) => (
                <Link key={href} href={href}>
                  <div className="flex items-center gap-2 p-3 rounded-xl border bg-card hover:bg-muted/50 hover:border-primary/20 transition-all text-sm font-medium card-hover">
                    <span className="text-base leading-none">{emoji}</span>
                    {label}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  label, value, icon: Icon, color, suffix, highlight,
}: {
  label: string; value: number; icon: React.ElementType
  color: string; suffix: string; highlight: boolean
}) {
  const colorMap: Record<string, { bg: string; icon: string; val: string }> = {
    blue:   { bg: 'bg-blue-500/10',   icon: 'text-blue-500',   val: 'text-blue-600' },
    purple: { bg: 'bg-accent/10',     icon: 'text-accent',     val: 'text-accent' },
    orange: { bg: 'bg-orange-500/10', icon: 'text-orange-500', val: 'text-orange-500' },
    gold:   { bg: 'bg-yellow-500/10', icon: 'text-yellow-500', val: 'text-foreground' },
  }
  const c = colorMap[color] ?? colorMap.blue

  return (
    <Card className={cn("card-hover", highlight && "border-primary/30 shadow-sm shadow-primary/10")}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
          <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", c.bg)}>
            <Icon className={cn("w-4 h-4", c.icon)} />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className={cn("text-3xl font-heading font-bold counter", c.val)}>
            {value.toLocaleString()}
          </span>
          <span className="text-xs text-muted-foreground font-medium">{suffix}</span>
        </div>
      </CardContent>
    </Card>
  )
}
