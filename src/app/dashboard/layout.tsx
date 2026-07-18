import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { DashboardHeader } from '@/components/dashboard/header'

export const dynamic = 'force-dynamic'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return redirect('/login')
  }

  // Ensure the DB User record exists (idempotent upsert)
  await prisma.user.upsert({
    where: { id: user.id },
    update: { email: user.email ?? '' },
    create: {
      id: user.id,
      email: user.email ?? '',
      name: user.user_metadata?.full_name ?? user.email?.split('@')[0] ?? 'User',
    },
  })

  // Find or create the workspace member for this user
  let member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
    include: { user: true },
  })

  if (!member) {
    // Auto-provision: find or create org + workspace + member
    let workspace = await prisma.workspace.findFirst()
    if (!workspace) {
      const org =
        (await prisma.organization.findFirst()) ??
        (await prisma.organization.create({ data: { name: 'My Org' } }))
      workspace = await prisma.workspace.create({
        data: { name: 'My Team', organizationId: org.id },
      })
    }
    member = await prisma.workspaceMember.create({
      data: { userId: user.id, workspaceId: workspace.id, role: 'ADMIN' },
      include: { user: true },
    })
  }

  // Guaranteed to exist after upsert above
  const displayName = member.user?.name ?? user.email?.split('@')[0] ?? 'User'
  const displayEmail = member.user?.email ?? user.email ?? ''

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar />
      <div className="flex flex-col flex-1 overflow-hidden min-w-0">
        <DashboardHeader
          userName={displayName}
          userEmail={displayEmail}
          xp={member.xp}
          level={member.level}
          streak={member.currentStreak}
        />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
