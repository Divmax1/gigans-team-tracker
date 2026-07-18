"use client"

import React, { useState, useTransition } from "react"
import { SOPFolder, SOPArticle, SOPCompletion } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BookOpen, CheckCircle2, Circle, ChevronRight, Plus, Settings } from "lucide-react"
import { toggleSOPCompletion, createSOPFolder, createSOPArticle } from "@/lib/actions/sop"

type ArticleWithCompletions = SOPArticle & { completions: SOPCompletion[] }
type FolderWithArticles = SOPFolder & { articles: ArticleWithCompletions[] }

interface KnowledgeClientProps {
  folders: FolderWithArticles[]
  currentMemberId: string
  role: string
  workspaceId: string
}

export function KnowledgeClient({ folders, currentMemberId, role, workspaceId }: KnowledgeClientProps) {
  const [activeArticle, setActiveArticle] = useState<ArticleWithCompletions | null>(null)
  const [isPending, startTransition] = useTransition()
  const isAdmin = role === 'ADMIN'

  const handleToggleCompletion = (articleId: string) => {
    startTransition(async () => {
      await toggleSOPCompletion(articleId, currentMemberId)
    })
  }

  const handleCreateFolder = () => {
    const name = prompt("Enter folder name:")
    if (name) {
      startTransition(async () => {
        await createSOPFolder(workspaceId, name, "New folder description")
      })
    }
  }

  const handleCreateArticle = (folderId: string) => {
    const title = prompt("Enter article title:")
    if (title) {
      startTransition(async () => {
        await createSOPArticle(folderId, title, "<p>New article content...</p>")
      })
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 p-4 md:p-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-heading tracking-tight">Knowledge Base</h1>
          <p className="text-muted-foreground mt-1">Standard Operating Procedures & Training</p>
        </div>
        {isAdmin && (
          <Button onClick={handleCreateFolder} className="gap-2">
            <Plus className="w-4 h-4" /> New Folder
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-6">
          {folders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No folders available.</p>
          ) : (
            folders.map(folder => (
              <div key={folder.id} className="space-y-3">
                <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                  {folder.name}
                  {isAdmin && (
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => handleCreateArticle(folder.id)}>
                      <Plus className="w-3 h-3" />
                    </Button>
                  )}
                </h3>
                <div className="space-y-1">
                  {folder.articles.map(article => {
                    const isCompleted = article.completions.some(c => c.memberId === currentMemberId)
                    const isActive = activeArticle?.id === article.id
                    return (
                      <button
                        key={article.id}
                        onClick={() => setActiveArticle(article)}
                        className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors text-left ${isActive ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-muted text-foreground'}`}
                      >
                        {isCompleted ? <CheckCircle2 className="w-4 h-4 text-success shrink-0" /> : <Circle className="w-4 h-4 text-muted-foreground shrink-0" />}
                        <span className="truncate">{article.title}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Article Content */}
        <div className="lg:col-span-3">
          {activeArticle ? (
            <Card className="min-h-[600px]">
              <CardHeader className="border-b bg-muted/20">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl">{activeArticle.title}</CardTitle>
                    <CardDescription className="mt-2">
                      Last updated {new Date(activeArticle.updatedAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  {isAdmin && (
                    <Button variant="outline" size="sm" className="gap-2">
                      <Settings className="w-4 h-4" /> Edit Article
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: activeArticle.content }} />
                
                <div className="mt-12 pt-6 border-t flex justify-end">
                  <Button 
                    onClick={() => handleToggleCompletion(activeArticle.id)}
                    variant={activeArticle.completions.some(c => c.memberId === currentMemberId) ? "outline" : "default"}
                    className="gap-2"
                    disabled={isPending}
                  >
                    {activeArticle.completions.some(c => c.memberId === currentMemberId) ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-success" /> Marked as Read
                      </>
                    ) : (
                      <>Mark as Read</>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
              <BookOpen className="w-12 h-12 mb-4 opacity-20" />
              <p>Select an article from the sidebar to start reading.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
