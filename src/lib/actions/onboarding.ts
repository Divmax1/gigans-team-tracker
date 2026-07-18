"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"

export async function toggleOnboardingTask(taskId: string, memberId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  // Ensure member belongs to user
  const member = await prisma.workspaceMember.findUnique({ where: { id: memberId } })
  if (!member || member.userId !== user.id) throw new Error("Unauthorized")

  const existing = await prisma.onboardingProgress.findUnique({
    where: { taskId_memberId: { taskId, memberId } }
  })

  if (existing) {
    await prisma.onboardingProgress.delete({
      where: { taskId_memberId: { taskId, memberId } }
    })
  } else {
    await prisma.onboardingProgress.create({
      data: { taskId, memberId, isCompleted: true, completedAt: new Date() }
    })
  }

  revalidatePath('/dashboard')
  return !existing
}

// Admin only: create a global onboarding task
export async function createOnboardingTask(workspaceId: string, title: string, description?: string, isRequired: boolean = true) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const member = await prisma.workspaceMember.findFirst({ where: { userId: user.id, workspaceId } })
  if (!member || member.role !== 'ADMIN') throw new Error("Unauthorized")

  const task = await prisma.onboardingTask.create({
    data: { workspaceId, title, description, isRequired }
  })

  revalidatePath('/dashboard/admin')
  revalidatePath('/dashboard')
  return task
}
