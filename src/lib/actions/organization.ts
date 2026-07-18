"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"

export async function updateOrganization(
  orgId: string, 
  data: { 
    name?: string; 
    teamName?: string; 
    teamColor?: string; 
    teamMotto?: string; 
    teamVision?: string;
    teamCurrency?: string;
    timeZone?: string;
  }
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  // Verify user is an admin of a workspace in this org
  const member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id, workspace: { organizationId: orgId } },
  })
  if (!member || member.role !== 'ADMIN') throw new Error("Unauthorized")

  const updated = await prisma.organization.update({
    where: { id: orgId },
    data,
  })

  revalidatePath('/dashboard/admin')
  return updated
}

export async function updateWorkspaceSettings(
  workspaceId: string,
  data: {
    baseXpMultiplier?: number;
    streakBonusRate?: number;
    weekendMultiplier?: number;
    dailyMissionXp?: number;
  }
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const member = await prisma.workspaceMember.findFirst({
    where: { userId: user.id, workspaceId },
  })
  if (!member || member.role !== 'ADMIN') throw new Error("Unauthorized")

  const updated = await prisma.workspaceSettings.upsert({
    where: { workspaceId },
    update: data,
    create: { workspaceId, ...data },
  })

  revalidatePath('/dashboard/admin')
  revalidatePath('/dashboard')
  return updated
}
