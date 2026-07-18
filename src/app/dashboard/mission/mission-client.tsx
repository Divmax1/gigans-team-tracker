"use client"

import React, { useState, useMemo, useCallback, useEffect } from "react"
import { ActivityDefinition, Category } from "@prisma/client"
import { ActivityCard } from "@/components/mission/activity-card"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { calculateLiveScore } from "@/lib/scoring"
import { useAutosave } from "@/hooks/use-autosave"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Zap, Flame, CheckCircle2, ChevronRight, ArrowLeft,
  CloudOff, Cloud, Loader2, Sparkles, Star
} from "lucide-react"
import { cn } from "@/lib/utils"

interface MissionClientProps {
  categories: (Category & { activities: ActivityDefinition[] })[]
  allActivities: ActivityDefinition[]
  userName: string
  streak: number
  level: number
}

const COMPLETION_MESSAGES = [
  "Outstanding. You showed up when it mattered.",
  "Another day, another step toward your best self.",
  "The compound effect is real — you're building momentum.",
  "Champions are made in the moments they don't feel like it.",
  "Streak secured. Rest. Recover. Repeat.",
]

export function MissionClient({ categories, allActivities, userName, streak, level }: MissionClientProps) {
  const [entries, setEntries] = useState<Record<string, number>>({})
  const [reflections, setReflections] = useState({
    biggestWin: '',
    biggestChallenge: '',
    learnings: '',
    focusTomorrow: '',
  })
  const [isCompleted, setIsCompleted] = useState(false)
  const [completionMsg] = useState(() =>
    COMPLETION_MESSAGES[Math.floor(Math.random() * COMPLETION_MESSAGES.length)]
  )
  const [showXpPopup, setShowXpPopup] = useState(false)

  const handleValueChange = useCallback((activityId: string, value: number) => {
    setEntries(prev => ({ ...prev, [activityId]: value }))
  }, [])

  const handleReflectionChange = useCallback((field: string, value: string) => {
    setReflections(prev => ({ ...prev, [field]: value }))
  }, [])

  const scoreState = useMemo(
    () => calculateLiveScore(allActivities, entries),
    [allActivities, entries]
  )

  const saveToApi = useCallback(async (_data: {
    entries: Record<string, number>
    reflections: Record<string, string>
  }) => {
    await new Promise(resolve => setTimeout(resolve, 500))
  }, [])

  const { saveStatus } = useAutosave({ entries, reflections }, saveToApi)

  const firstNameOnly = userName.split(' ')[0]
  const hour = new Date().getHours()
  const timeLabel = hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening'
  const requiredDone = scoreState.completedCount >= scoreState.totalRequired

  // Trigger XP popup when completing
  const handleComplete = () => {
    setShowXpPopup(true)
    setTimeout(() => {
      setShowXpPopup(false)
      setIsCompleted(true)
    }, 1800)
  }

  // ── Completion Screen ─────────────────────────────────────────────────────
  if (isCompleted) {
    return (
      <div className="min-h-full flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center space-y-8 animate-in fade-in zoom-in-95 duration-700">
          {/* Trophy */}
          <div className="relative inline-flex">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-2xl shadow-yellow-500/30">
              <span className="text-5xl">🏆</span>
            </div>
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <Star className="w-4 h-4 text-white fill-white" />
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-heading font-bold">Mission Complete</h1>
            <p className="text-xl text-muted-foreground">{completionMsg}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-muted/50 space-y-1">
              <p className="text-3xl font-heading font-bold text-primary">{scoreState.totalPoints}</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Points</p>
            </div>
            <div className="p-4 rounded-2xl bg-muted/50 space-y-1">
              <p className="text-3xl font-heading font-bold text-accent">+{scoreState.totalXP}</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">XP Earned</p>
            </div>
            <div className="p-4 rounded-2xl bg-muted/50 space-y-1">
              <p className="text-3xl font-heading font-bold text-orange-500">🔥 {streak + 1}</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Day Streak</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/dashboard" className="flex-1">
              <Button size="lg" className="w-full font-bold gap-2">
                View Dashboard <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="flex-1" onClick={() => setIsCompleted(false)}>
              Edit Entries
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-full">

      {/* XP Popup Animation */}
      {showXpPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="animate-in zoom-in-50 fade-in duration-300 text-center space-y-2">
            <div className="text-7xl font-heading font-black text-primary drop-shadow-2xl animate-bounce">
              +{scoreState.totalXP} XP
            </div>
            <div className="flex items-center justify-center gap-2 text-2xl font-bold">
              <Sparkles className="w-6 h-6 text-yellow-500" />
              <span>Mission Complete!</span>
              <Sparkles className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
        </div>
      )}

      {/* Mission Header */}
      <div className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur-sm">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="gap-1.5 -ml-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4" />
                Dashboard
              </Button>
            </Link>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">
                {new Date().toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Save status */}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              {saveStatus === 'saving' && <Loader2 className="w-3 h-3 animate-spin" />}
              {saveStatus === 'saved' && <Cloud className="w-3 h-3 text-success" />}
              {saveStatus === 'idle' && <Cloud className="w-3 h-3 text-success" />}
              {saveStatus === 'offline' && <CloudOff className="w-3 h-3 text-warning" />}
              <span className="hidden sm:inline">
                {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'offline' ? 'Offline — queued' : 'Saved'}
              </span>
            </div>
            {/* Streak */}
            <div className="flex items-center gap-1 text-sm font-bold text-accent">
              <Flame className="w-4 h-4" />
              {streak}
            </div>
            {/* Level */}
            <Badge variant="secondary" className="font-bold">Lv {level}</Badge>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 pb-40 xl:pb-12">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8 pt-8">

          {/* ── Main Column ────────────────────────────────────────────── */}
          <div className="space-y-10">

            {/* Hero greeting */}
            <div className="space-y-1">
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                {timeLabel} Mission
              </p>
              <h1 className="text-3xl md:text-4xl font-heading font-bold tracking-tight">
                Let&apos;s go, {firstNameOnly}.
              </h1>
              <p className="text-muted-foreground">
                {allActivities.length === 0
                  ? "No activities configured yet. Ask your admin to set up your workspace."
                  : `${allActivities.filter(a => a.isRequired).length} required · ${allActivities.filter(a => a.isPriority).length} priority activities today`
                }
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Zap className="w-4 h-4 text-primary" />
                  <span>Mission Progress</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">{scoreState.completedCount}/{scoreState.totalRequired} required</span>
                  <span className="font-heading font-bold text-primary text-lg">{scoreState.progressPercentage}%</span>
                </div>
              </div>
              <Progress
                value={scoreState.progressPercentage}
                className="h-2.5"
                indicatorClassName={cn(
                  "transition-all duration-500",
                  scoreState.progressPercentage >= 100 ? "bg-success" : "bg-primary"
                )}
              />
            </div>

            {/* Empty State */}
            {allActivities.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto text-3xl">📋</div>
                  <div>
                    <h3 className="font-heading font-bold text-lg">No activities yet</h3>
                    <p className="text-muted-foreground mt-1">Your admin needs to configure activities for your workspace.</p>
                  </div>
                  <Link href="/dashboard/admin">
                    <Button variant="outline">Go to Admin</Button>
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* Activity Categories */}
            <div className="space-y-10">
              {categories.map(category => (
                <section key={category.id} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-bold uppercase tracking-wider text-muted-foreground">
                      {category.name}
                    </h2>
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-xs text-muted-foreground">
                      {category.activities.length} {category.activities.length === 1 ? 'activity' : 'activities'}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {category.activities.map(activity => (
                      <ActivityCard
                        key={activity.id}
                        activity={activity}
                        value={entries[activity.id] || 0}
                        onChange={handleValueChange}
                      />
                    ))}
                    {category.activities.length === 0 && (
                      <p className="text-sm text-muted-foreground italic py-2">No activities in this category.</p>
                    )}
                  </div>
                </section>
              ))}
            </div>

            {/* Reflection Section */}
            {allActivities.length > 0 && (
              <section className="space-y-6 pt-8 border-t">
                <div className="space-y-1">
                  <h2 className="text-xl font-heading font-bold">Daily Reflection</h2>
                  <p className="text-sm text-muted-foreground">
                    Take 2 minutes to consolidate today&apos;s learning. This is your edge.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { id: 'biggestWin', label: '🏆 Biggest Win', placeholder: 'What went really well today?' },
                    { id: 'biggestChallenge', label: '⚡ Biggest Challenge', placeholder: 'What was the hardest moment?' },
                    { id: 'learnings', label: '🧠 Key Learning', placeholder: 'What did you learn or realise?' },
                    { id: 'focusTomorrow', label: '🎯 Tomorrow\'s Focus', placeholder: 'What is your #1 priority tomorrow?' },
                  ].map(({ id, label, placeholder }) => (
                    <div key={id} className="space-y-2">
                      <Label htmlFor={id} className="text-sm font-semibold">{label}</Label>
                      <Textarea
                        id={id}
                        placeholder={placeholder}
                        value={reflections[id as keyof typeof reflections]}
                        onChange={e => handleReflectionChange(id, e.target.value)}
                        className="resize-none min-h-[90px] text-sm"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Complete Button — desktop */}
            {allActivities.length > 0 && (
              <div className="hidden xl:flex justify-end pb-8">
                <Button
                  size="lg"
                  onClick={handleComplete}
                  className={cn(
                    "font-bold gap-2 shadow-lg transition-all duration-300",
                    requiredDone
                      ? "bg-success hover:bg-success/90 shadow-success/25"
                      : "shadow-primary/25"
                  )}
                >
                  {requiredDone ? (
                    <><CheckCircle2 className="w-4 h-4" /> Complete Mission</>
                  ) : (
                    <><Zap className="w-4 h-4" /> Mark Complete ({scoreState.completedCount}/{scoreState.totalRequired})</>
                  )}
                </Button>
              </div>
            )}
          </div>

          {/* ── Sticky Score Panel ──────────────────────────────────────── */}
          <div className="hidden xl:block">
            <div className="sticky top-20 space-y-4">
              <Card className="overflow-hidden">
                {/* Score header */}
                <div className="p-6 border-b bg-gradient-to-b from-primary/5 to-transparent text-center space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Live Score</p>
                  <p className={cn(
                    "text-6xl font-heading font-black tabular-nums transition-all duration-300",
                    scoreState.totalPoints > 0 ? "text-primary" : "text-muted"
                  )}>
                    {scoreState.totalPoints}
                  </p>
                </div>
                <CardContent className="p-5 space-y-3 text-sm">
                  <ScoreRow label="XP Earned" value={`+${scoreState.totalXP}`} className="text-accent font-bold" />
                  <ScoreRow label="Activities Done" value={`${scoreState.completedCount}`} />
                  <ScoreRow label="Remaining" value={`${Math.max(0, scoreState.totalRequired - scoreState.completedCount)}`} />
                </CardContent>
              </Card>

              {/* Complete CTA */}
              <Button
                size="lg"
                onClick={handleComplete}
                className={cn(
                  "w-full font-bold gap-2 transition-all duration-300",
                  requiredDone
                    ? "bg-success hover:bg-success/90"
                    : ""
                )}
              >
                {requiredDone ? (
                  <><CheckCircle2 className="w-4 h-4" /> Complete Mission</>
                ) : (
                  <><Zap className="w-4 h-4" /> Submit Progress</>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile Fixed Score Bar ─────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur-sm xl:hidden z-30 shadow-[0_-8px_32px_rgba(0,0,0,0.08)]">
        <div className="max-w-xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="text-center shrink-0">
              <p className="text-2xl font-heading font-bold text-primary leading-none">{scoreState.totalPoints}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">pts</p>
            </div>
            <div className="flex-1 space-y-1">
              <Progress
                value={scoreState.progressPercentage}
                className="h-1.5"
                indicatorClassName={scoreState.progressPercentage >= 100 ? "bg-success" : "bg-primary"}
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>{scoreState.completedCount}/{scoreState.totalRequired} done</span>
                <span>+{scoreState.totalXP} XP</span>
              </div>
            </div>
            <Button
              size="sm"
              onClick={handleComplete}
              className={cn(
                "shrink-0 font-bold gap-1 text-xs",
                requiredDone && "bg-success hover:bg-success/90"
              )}
            >
              {requiredDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5" />}
              Done
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ScoreRow({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className="flex items-center justify-between py-1 border-b border-muted/50 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn("font-semibold tabular-nums", className)}>{value}</span>
    </div>
  )
}
