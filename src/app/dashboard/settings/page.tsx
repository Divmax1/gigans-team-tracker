import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { SettingsClient } from './settings-client'

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return redirect('/login')

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
  })
  if (!dbUser) return redirect('/login')

  const member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id },
  })

  return <SettingsClient user={dbUser} role={member?.role ?? 'MEMBER'} />
}
