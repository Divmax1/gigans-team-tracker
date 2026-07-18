"use client"

import React, { useTransition } from "react"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Circle } from "lucide-react"
import { toggleOnboardingTask } from "@/lib/actions/onboarding"

interface Task {
  id: string
  title: string
  description: string | null
}

interface OnboardingWidgetProps {
  tasks: Task[]
  completedTaskIds: string[]
  memberId: string
}

export function OnboardingWidget({ tasks, completedTaskIds, memberId }: OnboardingWidgetProps) {
  const [isPending, startTransition] = useTransition()
  
  if (tasks.length === 0) return null

  const progress = Math.round((completedTaskIds.length / tasks.length) * 100)
  const isFullyCompleted = progress === 100

  // Hide the widget completely if 100% complete
  if (isFullyCompleted) return null

  const handleToggle = (taskId: string) => {
    startTransition(async () => {
      await toggleOnboardingTask(taskId, memberId)
    })
  }

  return (
    <Card className="border-primary/20 bg-primary/5 shadow-sm mb-8 animate-in fade-in duration-500">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-end">
          <div>
            <CardTitle className="text-lg">Getting Started</CardTitle>
            <CardDescription className="text-primary/70">Complete these steps to unlock your full potential.</CardDescription>
          </div>
          <span className="text-sm font-medium text-primary">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2 mt-2" />
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {tasks.map(task => {
            const isCompleted = completedTaskIds.includes(task.id)
            return (
              <button
                key={task.id}
                onClick={() => handleToggle(task.id)}
                disabled={isPending}
                className={`flex items-start gap-3 p-3 text-left border rounded-lg transition-colors ${
                  isCompleted 
                    ? 'bg-background/50 border-muted text-muted-foreground' 
                    : 'bg-background hover:bg-muted/50 border-primary/20 cursor-pointer'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-primary/50 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <p className={`text-sm font-medium leading-none ${isCompleted ? 'line-through opacity-70' : ''}`}>
                    {task.title}
                  </p>
                  {task.description && (
                    <p className={`text-xs ${isCompleted ? 'opacity-50' : 'text-muted-foreground'}`}>
                      {task.description}
                    </p>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
