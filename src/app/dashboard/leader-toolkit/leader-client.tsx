"use client"

import React, { useState, useTransition } from "react"
import { LeaderTemplate } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Briefcase, Plus, FileText, Settings, Copy } from "lucide-react"
import { createLeaderTemplate } from "@/lib/actions/leader"

interface LeaderClientProps {
  templates: LeaderTemplate[]
  role: string
  workspaceId: string
}

export function LeaderClient({ templates, role, workspaceId }: LeaderClientProps) {
  const [activeTemplate, setActiveTemplate] = useState<LeaderTemplate | null>(null)
  const [isPending, startTransition] = useTransition()
  
  const isLeaderOrAdmin = role === 'ADMIN' || role === 'LEADER'

  const categories = Array.from(new Set(templates.map(t => t.category)))

  const handleCreateTemplate = () => {
    const title = prompt("Enter template title:")
    const category = prompt("Enter category (e.g. Training, Review):")
    if (title && category) {
      startTransition(async () => {
        await createLeaderTemplate(workspaceId, title, category, "<p>New template content...</p>")
      })
    }
  }

  const handleCopyTemplate = () => {
    if (activeTemplate) {
      navigator.clipboard.writeText(activeTemplate.content.replace(/<[^>]+>/g, ''))
      alert("Template copied to clipboard (plain text).")
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 p-4 md:p-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-heading tracking-tight">Leader Toolkit</h1>
          <p className="text-muted-foreground mt-1">Reusable templates and frameworks for team building.</p>
        </div>
        {isLeaderOrAdmin && (
          <Button onClick={handleCreateTemplate} className="gap-2">
            <Plus className="w-4 h-4" /> New Template
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-6">
          {categories.length === 0 ? (
            <p className="text-sm text-muted-foreground">No templates available.</p>
          ) : (
            categories.map(category => (
              <div key={category} className="space-y-3">
                <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                  {category}
                </h3>
                <div className="space-y-1">
                  {templates.filter(t => t.category === category).map(template => {
                    const isActive = activeTemplate?.id === template.id
                    return (
                      <button
                        key={template.id}
                        onClick={() => setActiveTemplate(template)}
                        className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors text-left ${isActive ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-muted text-foreground'}`}
                      >
                        <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="truncate">{template.title}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Template Content */}
        <div className="lg:col-span-3">
          {activeTemplate ? (
            <Card className="min-h-[600px]">
              <CardHeader className="border-b bg-muted/20">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl">{activeTemplate.title}</CardTitle>
                    <CardDescription className="mt-2">
                      {activeTemplate.category}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2" onClick={handleCopyTemplate}>
                      <Copy className="w-4 h-4" /> Copy
                    </Button>
                    {isLeaderOrAdmin && (
                      <Button variant="outline" size="sm" className="gap-2">
                        <Settings className="w-4 h-4" /> Edit
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: activeTemplate.content }} />
              </CardContent>
            </Card>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
              <Briefcase className="w-12 h-12 mb-4 opacity-20" />
              <p>Select a template from the sidebar to view it.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
