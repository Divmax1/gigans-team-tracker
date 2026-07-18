"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"

export async function createSOPFolder(workspaceId: string, name: string, description?: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const member = await prisma.workspaceMember.findFirst({ where: { userId: user.id, workspaceId } })
  if (!member || member.role !== 'ADMIN') throw new Error("Unauthorized or not an admin")

  const folder = await prisma.sOPFolder.create({
    data: { workspaceId, name, description }
  })
  
  revalidatePath('/dashboard/knowledge-base')
  return folder
}

export async function createSOPArticle(folderId: string, title: string, content: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const folder = await prisma.sOPFolder.findUnique({ where: { id: folderId } })
  if (!folder) throw new Error("Folder not found")

  const member = await prisma.workspaceMember.findFirst({ where: { userId: user.id, workspaceId: folder.workspaceId } })
  if (!member || member.role !== 'ADMIN') throw new Error("Unauthorized or not an admin")

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')

  const article = await prisma.sOPArticle.create({
    data: { folderId, title, slug, content, isPublished: true, authorId: member.id }
  })

  revalidatePath('/dashboard/knowledge-base')
  return article
}

export async function updateSOPArticle(articleId: string, title: string, content: string, isPublished: boolean) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const article = await prisma.sOPArticle.findUnique({ where: { id: articleId }, include: { folder: true } })
  if (!article) throw new Error("Article not found")

  const member = await prisma.workspaceMember.findFirst({ where: { userId: user.id, workspaceId: article.folder.workspaceId } })
  if (!member || member.role !== 'ADMIN') throw new Error("Unauthorized or not an admin")

  const updated = await prisma.sOPArticle.update({
    where: { id: articleId },
    data: { title, content, isPublished }
  })

  revalidatePath('/dashboard/knowledge-base')
  return updated
}

export async function toggleSOPCompletion(articleId: string, memberId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  // Verify the member belongs to the current user
  const member = await prisma.workspaceMember.findUnique({ where: { id: memberId } })
  if (!member || member.userId !== user.id) throw new Error("Unauthorized")

  const existing = await prisma.sOPCompletion.findUnique({
    where: { articleId_memberId: { articleId, memberId } }
  })

  if (existing) {
    await prisma.sOPCompletion.delete({
      where: { articleId_memberId: { articleId, memberId } }
    })
  } else {
    await prisma.sOPCompletion.create({
      data: { articleId, memberId }
    })
  }

  revalidatePath('/dashboard/knowledge-base')
  return !existing
}
