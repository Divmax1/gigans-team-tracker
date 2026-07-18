"use client"

import React, { useState, useEffect, useCallback } from "react"
import { ActivityDefinition } from "@prisma/client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Zap, CheckCircle2, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface ActivityCardProps {
  activity: ActivityDefinition
  value: number
  onChange: (activityId: string, value: number) => void
}

export const ActivityCard = React.memo(function ActivityCard({
  activity,
  value,
  onChange,
}: ActivityCardProps) {
  const [localValue, setLocalValue] = useState(value)
  const [justIncremented, setJustIncremented] = useState(false)

  useEffect(() => {
    setLocalValue(value)
  }, [value])

  const target = activity.dailyTarget ?? 0
  const progress = target > 0 ? Math.min(100, (localValue / target) * 100) : 0
  const isComplete = target > 0 && localValue >= target
  const remaining = Math.max(0, target - localValue)

  const commitChange = useCallback(
    (newValue: number) => {
      const clamped = Math.max(0, newValue)
      const wasIncrement = clamped > localValue
      setLocalValue(clamped)
      onChange(activity.id, clamped)
      if (wasIncrement) {
        setJustIncremented(true)
        setTimeout(() => setJustIncremented(false), 400)
      }
    },
    [activity.id, localValue, onChange]
  )

  const handleIncrement = () => commitChange(localValue + 1)
  const handleDecrement = () => commitChange(localValue - 1)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10)
    commitChange(isNaN(val) ? 0 : val)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") { e.preventDefault(); handleIncrement() }
    if (e.key === "ArrowDown") { e.preventDefault(); handleDecrement() }
  }

  const encouragement =
    isComplete && localValue > target ? "Overachiever! 🔥" :
    isComplete ? "Done! 🎉" :
    remaining === 1 ? "1 more to go!" :
    progress >= 75 ? "Almost there!" :
    ""

  return (
    <Card className={cn(
      "transition-all duration-200",
      isComplete
        ? "border-success/40 bg-success/5"
        : "hover:border-primary/30 hover:shadow-sm"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">

          {/* Left: Info */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-center flex-wrap gap-2">
              <h4 className={cn(
                "font-semibold text-sm leading-snug",
                isComplete ? "text-success" : "text-foreground"
              )}>
                {activity.name}
              </h4>
              {isComplete && <CheckCircle2 className="w-4 h-4 text-success shrink-0" />}
              {activity.isPriority && (
                <Badge className="text-[10px] px-1.5 py-0 bg-orange-500/10 text-orange-600 border-orange-500/20 font-semibold">
                  Priority
                </Badge>
              )}
              {activity.isRequired && !activity.isPriority && (
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-semibold">
                  Required
                </Badge>
              )}
            </div>

            {/* XP + encouragement */}
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Star className="w-3 h-3 text-accent" />
                {activity.xpReward} XP
              </span>
              {encouragement && (
                <span className={cn(
                  "font-medium",
                  isComplete ? "text-success" : "text-primary"
                )}>
                  {encouragement}
                </span>
              )}
            </div>

            {/* Progress bar */}
            {target > 0 && (
              <div className="space-y-1 pt-0.5">
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      isComplete ? "bg-success" : "bg-primary"
                    )}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-[10px] text-muted-foreground">
                  {localValue} / {target} target
                </p>
              </div>
            )}
          </div>

          {/* Right: Stepper */}
          <div className="flex items-center gap-1 shrink-0">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={handleDecrement}
              disabled={localValue <= 0}
              className="w-8 h-8 rounded-lg border-border/60"
              aria-label="Decrease"
            >
              <Minus className="w-3.5 h-3.5" />
            </Button>

            <div className={cn(
              "w-14 h-8 flex items-center justify-center rounded-lg border font-heading font-bold text-base tabular-nums transition-all duration-200",
              justIncremented
                ? "bg-primary/10 border-primary/30 text-primary scale-105"
                : isComplete
                ? "bg-success/10 border-success/30 text-success"
                : "bg-background border-border/60 text-foreground"
            )}>
              <input
                type="number"
                value={localValue === 0 ? "" : localValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="0"
                className="w-full text-center bg-transparent border-0 outline-none font-heading font-bold text-base tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>

            <Button
              variant="outline"
              size="icon-sm"
              onClick={handleIncrement}
              className="w-8 h-8 rounded-lg border-border/60 hover:bg-primary/5 hover:border-primary/30 hover:text-primary"
              aria-label="Increase"
            >
              <Plus className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
})
