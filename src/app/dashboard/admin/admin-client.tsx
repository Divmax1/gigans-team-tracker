"use client"

import React, { useState, useTransition } from "react"
import { Category, ActivityDefinition, Organization, WorkspaceSettings } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Settings2, GripVertical, CheckCircle2 } from "lucide-react"
import { updateOrganization, updateWorkspaceSettings } from "@/lib/actions/organization"

interface AdminClientProps {
  categories: (Category & { activities: ActivityDefinition[] })[]
  workspaceId: string
  organization: Organization
  settings: WorkspaceSettings | null
}

export function AdminClient({ categories, workspaceId, organization, settings }: AdminClientProps) {
  const [activeTab, setActiveTab] = useState("activities")
  const [isPending, startTransition] = useTransition()

  // Scoring State
  const [baseXp, setBaseXp] = useState(settings?.baseXpMultiplier ?? 1.0)
  const [streakRate, setStreakRate] = useState(settings?.streakBonusRate ?? 5)
  const [weekendMulti, setWeekendMulti] = useState(settings?.weekendMultiplier === 2.0)

  // Org State
  const [orgName, setOrgName] = useState(organization.name)
  const [teamName, setTeamName] = useState(organization.teamName ?? "")
  const [teamColor, setTeamColor] = useState(organization.teamColor ?? "#2563eb")

  const handleSaveScoring = () => {
    startTransition(async () => {
      await updateWorkspaceSettings(workspaceId, {
        baseXpMultiplier: baseXp,
        streakBonusRate: streakRate,
        weekendMultiplier: weekendMulti ? 2.0 : 1.0
      })
      alert("Scoring config saved")
    })
  }

  const handleSaveOrg = () => {
    startTransition(async () => {
      await updateOrganization(organization.id, {
        name: orgName,
        teamName,
        teamColor
      })
      alert("Organization details saved")
    })
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 p-4 md:p-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-heading tracking-tight">System Administration</h1>
          <p className="text-muted-foreground mt-1">Configure scoring, build activities, and manage the organization.</p>
        </div>
      </div>

      <div className="flex gap-4 border-b">
        <button 
          className={`pb-4 px-2 font-medium border-b-2 transition-colors ${activeTab === 'activities' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
          onClick={() => setActiveTab('activities')}
        >
          Activity Builder
        </button>
        <button 
          className={`pb-4 px-2 font-medium border-b-2 transition-colors ${activeTab === 'settings' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
          onClick={() => setActiveTab('settings')}
        >
          Organization Settings
        </button>
      </div>

      {activeTab === 'activities' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Categories & Activities</h2>
              <Button size="sm" className="gap-2"><Plus className="w-4 h-4"/> New Category</Button>
            </div>

            {categories.map(category => (
              <Card key={category.id} className="overflow-hidden">
                <CardHeader className="bg-muted/20 border-b py-4">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <GripVertical className="w-4 h-4 text-muted-foreground cursor-move" />
                      {category.name}
                    </CardTitle>
                    <Button variant="ghost" size="sm" className="h-8">Edit Category</Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  {category.activities.map((activity, idx) => (
                    <div key={activity.id} className={`flex items-center justify-between p-4 ${idx !== category.activities.length - 1 ? 'border-b' : ''}`}>
                      <div className="flex items-center gap-4">
                        <GripVertical className="w-4 h-4 text-muted-foreground cursor-move" />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{activity.name}</h4>
                            {activity.isPriority && <Badge variant="destructive" className="h-5 px-1.5 text-[10px]">PRIORITY</Badge>}
                            {!activity.isActive && <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">INACTIVE</Badge>}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {activity.inputType} • {activity.xpReward} XP • Formula: <code className="bg-muted px-1 py-0.5 rounded text-accent">{activity.pointsFormula}</code>
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Settings2 className="w-3 h-3" /> Configure
                      </Button>
                    </div>
                  ))}
                  <div className="p-4 bg-primary/5 flex justify-center">
                    <Button variant="ghost" size="sm" className="text-primary gap-2 w-full border-dashed border-2 border-primary/20">
                      <Plus className="w-4 h-4" /> Add Activity to {category.name}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Global Scoring Config</CardTitle>
                <CardDescription>Adjust organization-wide gamification multipliers.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Base XP Multiplier</Label>
                  <Input type="number" value={baseXp} onChange={e => setBaseXp(Number(e.target.value))} step={0.1} />
                </div>
                <div className="space-y-2">
                  <Label>Streak Bonus Rate</Label>
                  <Input type="number" value={streakRate} onChange={e => setStreakRate(Number(e.target.value))} />
                  <p className="text-xs text-muted-foreground">+{streakRate}% XP per streak day</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="space-y-0.5">
                    <Label>Enable Weekend Multipliers</Label>
                    <p className="text-xs text-muted-foreground">Double XP on Sat/Sun</p>
                  </div>
                  <Switch checked={weekendMulti} onCheckedChange={setWeekendMulti} />
                </div>
                <Button className="w-full mt-4" onClick={handleSaveScoring} disabled={isPending}>Save Configuration</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Organization Details</CardTitle>
            <CardDescription>Manage your workspace settings and branding</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Organization Name</Label>
              <Input value={orgName} onChange={e => setOrgName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Team Name</Label>
              <Input value={teamName} onChange={e => setTeamName(e.target.value)} placeholder="e.g. GTE Sales Team" />
            </div>
            <div className="space-y-2">
              <Label>Brand Color (Hex)</Label>
              <div className="flex gap-2">
                <div className="w-10 h-10 rounded border" style={{ backgroundColor: teamColor }} />
                <Input value={teamColor} onChange={e => setTeamColor(e.target.value)} placeholder="#2563eb" className="flex-1" />
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 bg-success/10 text-success rounded-lg border border-success/20">
              <CheckCircle2 className="w-5 h-5" />
              <span>Workspace is active and billing is up to date.</span>
            </div>
            <Button onClick={handleSaveOrg} disabled={isPending}>Update Details</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
