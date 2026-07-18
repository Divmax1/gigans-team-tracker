import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { KnowledgeClient } from './knowledge-client'

export const dynamic = 'force-dynamic'

export default async function KnowledgeBasePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/login')
  }

  const member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
    include: { workspace: true }
  })

  if (!member) {
    return redirect('/dashboard')
  }

  const folders = await prisma.sOPFolder.findMany({
    where: { workspaceId: member.workspaceId },
    include: {
      articles: {
        orderBy: { orderIndex: 'asc' },
        include: { completions: true }
      }
    },
    orderBy: { orderIndex: 'asc' }
  })

  return <KnowledgeClient folders={folders} currentMemberId={member.id} role={member.role} workspaceId={member.workspaceId} />
}
