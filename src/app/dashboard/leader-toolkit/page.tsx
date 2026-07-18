import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { LeaderClient } from './leader-client'

export const dynamic = 'force-dynamic'

export default async function LeaderToolkitPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/login')
  }

  const member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
  })

  if (!member) {
    return redirect('/dashboard')
  }

  const templates = await prisma.leaderTemplate.findMany({
    where: { workspaceId: member.workspaceId },
    orderBy: { createdAt: 'desc' }
  })

  return <LeaderClient templates={templates} role={member.role} workspaceId={member.workspaceId} />
}
