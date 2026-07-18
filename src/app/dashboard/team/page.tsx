import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { TeamClient } from './team-client'

export const dynamic = 'force-dynamic'

export default async function TeamPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/login')
  }

  // Find the workspace member for this user
  const currentUser = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
    include: { workspace: true }
  })

  if (!currentUser) {
    return redirect('/dashboard') // Fallback if no workspace
  }

  // Fetch all members in this workspace
  const members = await prisma.workspaceMember.findMany({
    where: { workspaceId: currentUser.workspaceId },
    include: {
      user: true,
      coachingNotes: {
        orderBy: { createdAt: 'desc' },
        take: 5
      }
    },
    orderBy: { xp: 'desc' }
  })

  return <TeamClient members={members} />
}
