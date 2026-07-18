import * as React from "react"
import { Flame, Star, Target, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface MorningBriefProps {
  userName: string
  currentStreak: number
  level: number
  yesterdaysScore: number
  priorityCount: number
}

export function MorningBrief({
  userName,
  currentStreak,
  level,
  yesterdaysScore,
  priorityCount
}: MorningBriefProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h1 className="text-3xl font-heading font-bold tracking-tight">
          Good Morning, {userName.toUpperCase()}
        </h1>
        <p className="text-muted-foreground text-lg">
          Let&apos;s make today count. Here is your daily intelligence briefing.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-card to-card/50 border-orange-500/20">
          <CardContent className="p-4 flex items-center space-x-4">
            <div className="p-2 bg-orange-500/10 rounded-full text-orange-500">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Current Streak</p>
              <p className="text-2xl font-bold">{currentStreak} Days</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card/50 border-yellow-500/20">
          <CardContent className="p-4 flex items-center space-x-4">
            <div className="p-2 bg-yellow-500/10 rounded-full text-yellow-500">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Level</p>
              <p className="text-2xl font-bold">{level}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card/50 border-primary/20">
          <CardContent className="p-4 flex items-center space-x-4">
            <div className="p-2 bg-primary/10 rounded-full text-primary">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Yesterday&apos;s Score</p>
              <p className="text-2xl font-bold">{yesterdaysScore}/100</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card/50 border-accent/20">
          <CardContent className="p-4 flex items-center space-x-4">
            <div className="p-2 bg-accent/10 rounded-full text-accent">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Today&apos;s Focus</p>
              <p className="text-2xl font-bold">{priorityCount} Priorities</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
