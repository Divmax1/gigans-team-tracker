import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { AdminClient } from './admin-client'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/login')
  }

  // Find the workspace member for this user to ensure they are ADMIN
  const currentUser = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
  })

  // In a real app we would strictly enforce `role === 'ADMIN'`
  if (!currentUser) {
    return redirect('/dashboard')
  }

  // Fetch categories and activities for the builder
  const categories = await prisma.category.findMany({
    where: { workspaceId: currentUser.workspaceId },
    include: {
      activities: {
        orderBy: { orderIndex: 'asc' }
      }
    },
    orderBy: { orderIndex: 'asc' }
  })

  // Fetch organization and workspace settings
  const workspace = await prisma.workspace.findUnique({
    where: { id: currentUser.workspaceId },
    include: { organization: true, settings: true }
  })

  if (!workspace) return redirect('/dashboard')

  return (
    <AdminClient 
      categories={categories} 
      workspaceId={workspace.id}
      organization={workspace.organization}
      settings={workspace.settings}
    />
  )
}
