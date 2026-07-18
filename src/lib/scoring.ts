import { ActivityDefinition } from "@prisma/client"

export type LiveScoreState = {
  totalPoints: number
  totalXP: number
  progressPercentage: number
  completedCount: number
  totalRequired: number
}

export function calculateLiveScore(
  activities: ActivityDefinition[],
  entries: Record<string, number>
): LiveScoreState {
  let totalPoints = 0
  let totalXP = 0
  let completedCount = 0
  let totalRequired = 0

  for (const activity of activities) {
    if (activity.isRequired) {
      totalRequired++
    }

    const value = entries[activity.id] || 0
    const target = activity.dailyTarget || 0

    // Evaluate points formula safely
    if (activity.pointsFormula) {
      try {
        // Simple evaluator: expects 'value' to be the variable
        const calculatePoints = new Function("value", `return ${activity.pointsFormula}`)
        totalPoints += Number(calculatePoints(value)) || 0
      } catch (e) {
        totalPoints += value // fallback
      }
    } else {
      totalPoints += value
    }

    // Progress and XP calculation
    if (target > 0 && value >= target) {
      totalXP += activity.xpReward
      if (activity.isRequired) {
        completedCount++
      }
    }
  }

  const progressPercentage = totalRequired > 0 
    ? Math.min(100, Math.round((completedCount / totalRequired) * 100))
    : 0

  return {
    totalPoints,
    totalXP,
    progressPercentage,
    completedCount,
    totalRequired
  }
}
