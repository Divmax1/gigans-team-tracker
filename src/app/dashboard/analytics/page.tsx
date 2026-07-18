import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { AnalyticsClient } from './analytics-client'

export const dynamic = 'force-dynamic'

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return redirect('/login')

  const member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
  })
  if (!member) return redirect('/dashboard')

  // Real data: last 30 days of daily missions
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const missions = await prisma.dailyMission.findMany({
    where: {
      memberId: member.id,
      date: { gte: thirtyDaysAgo },
    },
    orderBy: { date: 'asc' },
    include: {
      entries: {
        include: { activityDefinition: { include: { category: true } } },
      },
    },
  })

  // Build chart data: last 7 days
  const dailyData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const found = missions.find(m => {
      const md = new Date(m.date)
      return md.toDateString() === d.toDateString()
    })
    return {
      name: d.toLocaleDateString('en', { weekday: 'short' }),
      score: found?.dailyScore ?? 0,
    }
  })

  // Category completion: sum entries per category
  const catMap = new Map<string, { name: string; points: number }>()
  for (const mission of missions) {
    for (const entry of mission.entries) {
      const catName = entry.activityDefinition.category?.name ?? 'Uncategorized'
      const existing = catMap.get(catName) ?? { name: catName, points: 0 }
      catMap.set(catName, { name: catName, points: existing.points + entry.pointsEarned })
    }
  }
  const categoryData = Array.from(catMap.values()).sort((a, b) => b.points - a.points)

  const totalPoints = missions.reduce((a, m) => a + m.dailyScore, 0)
  const avgDaily = missions.length > 0 ? Math.round(totalPoints / missions.length) : 0
  const bestDay = missions.reduce((best, m) => m.dailyScore > best ? m.dailyScore : best, 0)
  const completedMissions = missions.filter(m => m.isCompleted).length

  return (
    <AnalyticsClient
      dailyData={dailyData}
      categoryData={categoryData}
      totalPoints={totalPoints}
      avgDaily={avgDaily}
      bestDay={bestDay}
      completedMissions={completedMissions}
      totalMissions={missions.length}
    />
  )
}
