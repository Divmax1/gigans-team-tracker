"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"

export async function createLeaderTemplate(workspaceId: string, title: string, category: string, content: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const member = await prisma.workspaceMember.findFirst({ where: { userId: user.id, workspaceId } })
  if (!member || (member.role !== 'ADMIN' && member.role !== 'LEADER')) throw new Error("Unauthorized")

  const template = await prisma.toolkitItem.create({
    data: { workspaceId, title, content, type: "TEMPLATE" }
  })
  
  revalidatePath('/dashboard/leader-toolkit')
  return template
}

export async function updateLeaderTemplate(templateId: string, title: string, category: string, content: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const template = await prisma.toolkitItem.findUnique({ where: { id: templateId } })
  if (!template) throw new Error("Template not found")

  const member = await prisma.workspaceMember.findFirst({ where: { userId: user.id, workspaceId: template.workspaceId } })
  if (!member || (member.role !== 'ADMIN' && member.role !== 'LEADER')) throw new Error("Unauthorized")

  const updated = await prisma.toolkitItem.update({
    where: { id: templateId },
    data: { title, content }
  })

  revalidatePath('/dashboard/leader-toolkit')
  return updated
}

export async function deleteLeaderTemplate(templateId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const template = await prisma.toolkitItem.findUnique({ where: { id: templateId } })
  if (!template) throw new Error("Template not found")

  const member = await prisma.workspaceMember.findFirst({ where: { userId: user.id, workspaceId: template.workspaceId } })
  if (!member || (member.role !== 'ADMIN' && member.role !== 'LEADER')) throw new Error("Unauthorized")

  await prisma.toolkitItem.delete({
    where: { id: templateId }
  })

  revalidatePath('/dashboard/leader-toolkit')
}
