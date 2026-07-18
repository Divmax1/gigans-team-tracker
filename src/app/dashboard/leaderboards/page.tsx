import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { LeaderboardClient } from './leaderboard-client'

export const dynamic = 'force-dynamic'

export default async function LeaderboardsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return redirect('/login')

  const currentUser = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
  })
  if (!currentUser) return redirect('/dashboard')

  const members = await prisma.workspaceMember.findMany({
    where: { workspaceId: currentUser.workspaceId },
    include: { user: true },
    orderBy: { xp: 'desc' },
  })

  return <LeaderboardClient members={members} currentUserId={user.id} />
}
