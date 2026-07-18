import React from "react"
import prisma from "@/lib/prisma"
import { MissionClient } from "./mission-client"
import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"

export const dynamic = 'force-dynamic'

export default async function DailyMissionPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return redirect('/login')

  const member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
    include: { user: true },
  })

  const workspaceId = member?.workspaceId

  const categories = await prisma.category.findMany({
    where: workspaceId ? { workspaceId } : {},
    include: {
      activities: {
        where: { isActive: true },
        orderBy: { orderIndex: 'asc' },
      },
    },
    orderBy: { orderIndex: 'asc' },
  })

  const allActivities = categories.flatMap(c => c.activities)
  const displayName = member?.user?.name ?? user.email?.split('@')[0] ?? 'Gigan'

  return (
    <div className="min-h-full">
      <MissionClient
        categories={categories}
        allActivities={allActivities}
        userName={displayName}
        streak={member?.currentStreak ?? 0}
        level={member?.level ?? 1}
      />
    </div>
  )
}
