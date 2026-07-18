"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Cell,
} from 'recharts'
import { TrendingUp, Target, Zap, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalyticsClientProps {
  dailyData: { name: string; score: number }[]
  categoryData: { name: string; points: number }[]
  totalPoints: number
  avgDaily: number
  bestDay: number
  completedMissions: number
  totalMissions: number
}

const CHART_COLORS = [
  'hsl(221, 83%, 53%)',
  'hsl(262, 83%, 58%)',
  'hsl(142, 72%, 38%)',
  'hsl(38, 92%, 50%)',
]

const tooltipStyle = {
  backgroundColor: 'hsl(var(--card))',
  border: '1px solid hsl(var(--border))',
  borderRadius: '10px',
  fontSize: '13px',
  color: 'hsl(var(--foreground))',
  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
}

export function AnalyticsClient({
  dailyData, categoryData, totalPoints, avgDaily,
  bestDay, completedMissions, totalMissions,
}: AnalyticsClientProps) {
  const completionRate = totalMissions > 0 ? Math.round((completedMissions / totalMissions) * 100) : 0

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="border-b bg-card/50">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-heading font-black tracking-tight">Analytics</h1>
          <p className="text-muted-foreground mt-1">Performance insights for the last 30 days.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Points', value: totalPoints.toLocaleString(), icon: Target, color: 'text-primary bg-primary/10', sub: '30 days' },
            { label: 'Daily Average', value: avgDaily.toLocaleString(), icon: TrendingUp, color: 'text-accent bg-accent/10', sub: 'pts/day' },
            { label: 'Best Day', value: bestDay.toLocaleString(), icon: Zap, color: 'text-orange-500 bg-orange-500/10', sub: 'pts' },
            { label: 'Completion', value: `${completionRate}%`, icon: CheckCircle2, color: 'text-success bg-success/10', sub: `${completedMissions}/${totalMissions}` },
          ].map(s => (
            <Card key={s.label} className="card-hover">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{s.label}</span>
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", s.color)}>
                    <s.icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-heading font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Area chart — score trend */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Daily Score — Last 7 Days</CardTitle>
              <CardDescription>Your performance trend this week</CardDescription>
            </CardHeader>
            <CardContent>
              {dailyData.some(d => d.score > 0) ? (
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={dailyData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                    <defs>
                      <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="hsl(221,83%,53%)" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="hsl(221,83%,53%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false}
                      tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={8} />
                    <YAxis axisLine={false} tickLine={false}
                      tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                    <RechartsTooltip contentStyle={tooltipStyle} />
                    <Area type="monotone" dataKey="score" stroke="hsl(221,83%,53%)"
                      strokeWidth={2.5} fill="url(#scoreGrad)" dot={{ r: 4, fill: 'hsl(221,83%,53%)' }}
                      activeDot={{ r: 6 }} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-60 flex flex-col items-center justify-center gap-3 text-center border-2 border-dashed rounded-xl">
                  <div className="text-4xl">📊</div>
                  <div>
                    <p className="font-semibold">No data yet</p>
                    <p className="text-sm text-muted-foreground">Complete daily missions to see your trends here.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Category breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">By Category</CardTitle>
              <CardDescription>Points earned per category</CardDescription>
            </CardHeader>
            <CardContent>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 8, left: 0, bottom: 0 }}>
                    <XAxis type="number" axisLine={false} tickLine={false}
                      tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis type="category" dataKey="name" axisLine={false} tickLine={false}
                      tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} width={80} />
                    <RechartsTooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="points" radius={[0, 6, 6, 0]}>
                      {categoryData.map((_, i) => (
                        <Cell key={`cell-cat-${i}`} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-60 flex flex-col items-center justify-center gap-3 text-center border-2 border-dashed rounded-xl">
                  <div className="text-4xl">🗂️</div>
                  <p className="text-sm text-muted-foreground">Complete activities to see category breakdown.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Insights cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              emoji: '📈',
              title: 'Consistency Score',
              body: totalMissions >= 7
                ? `You completed ${totalMissions} missions in 30 days. Excellent consistency.`
                : `You completed ${totalMissions} mission${totalMissions !== 1 ? 's' : ''} so far. Aim for daily check-ins.`,
              color: 'border-primary/20 bg-primary/5',
            },
            {
              emoji: '🏆',
              title: 'Best Performance',
              body: bestDay > 0
                ? `Your peak single-day score is ${bestDay} points. Set a new record tomorrow.`
                : 'Log your first mission to set a personal best.',
              color: 'border-yellow-500/20 bg-yellow-500/5',
            },
            {
              emoji: '🎯',
              title: 'Mission Completion',
              body: completedMissions > 0
                ? `${completionRate}% of your missions were fully completed. ${completionRate >= 80 ? 'Outstanding!' : 'Keep pushing for 80%+.'}`
                : 'Complete your first mission to track your completion rate.',
              color: 'border-success/20 bg-success/5',
            },
          ].map(insight => (
            <Card key={insight.title} className={cn("border", insight.color)}>
              <CardContent className="p-5 space-y-2">
                <div className="text-2xl">{insight.emoji}</div>
                <h3 className="font-bold text-sm">{insight.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{insight.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
