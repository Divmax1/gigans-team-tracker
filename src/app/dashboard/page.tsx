import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { DashboardClient } from './dashboard-client'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return redirect('/login')

  const member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
    include: { user: true },
  })

  if (!member) return redirect('/login')

  const missions = await prisma.dailyMission.findMany({
    where: { memberId: member.id },
    orderBy: { date: 'desc' },
    take: 365,
    include: {
      entries: {
        include: { activityDefinition: true },
      },
    },
  })

  // Fetch onboarding
  const onboardingTasks = await prisma.onboardingTask.findMany({
    where: { workspaceId: member.workspaceId, isRequired: true },
    orderBy: { orderIndex: 'asc' }
  })
  
  const progress = await prisma.onboardingProgress.findMany({
    where: { memberId: member.id }
  })
  
  const completedTaskIds = progress.map(p => p.taskId)

  return (
    <DashboardClient 
      member={member} 
      missions={missions} 
      onboardingTasks={onboardingTasks}
      completedTaskIds={completedTaskIds}
    />
  )
}
