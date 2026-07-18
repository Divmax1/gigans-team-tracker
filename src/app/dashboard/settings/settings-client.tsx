"use client"

import React, { useState, useEffect } from "react"
import { User } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Smartphone, Download, Moon, Sun, Monitor, Shield, Bell, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface SettingsClientProps {
  user: User
  role: string
}

export function SettingsClient({ user, role }: SettingsClientProps) {
  const [theme, setTheme] = useState("system")
  const [notifications, setNotifications] = useState({ daily: true, weekly: true, achievements: true })
  const [isInstallable, setIsInstallable] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handler = (e: any) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsInstallable(true)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') setIsInstallable(false)
    setDeferredPrompt(null)
  }

  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  const Section = ({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) => (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-base font-bold">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="pt-0 space-y-0 divide-y divide-border">
        {children}
      </CardContent>
    </Card>
  )

  const SettingRow = ({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) => (
    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
      <div className="space-y-0.5 pr-4">
        <p className="text-sm font-semibold">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  )

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="border-b bg-card/50">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-heading font-black tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account, preferences, and app.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        {/* Profile */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-bold">Profile</CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-muted">
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=2563eb&textColor=ffffff`} />
                <AvatarFallback className="bg-primary text-primary-foreground font-bold text-lg">{initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-lg">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <span className={cn(
                  "inline-block mt-1.5 text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
                  role === 'ADMIN' ? "bg-red-500/10 text-red-600" :
                  role === 'LEADER' ? "bg-amber-500/10 text-amber-600" :
                  "bg-blue-500/10 text-blue-600"
                )}>
                  {role.charAt(0) + role.slice(1).toLowerCase()}
                </span>
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Display Name</Label>
                <Input defaultValue={user.name} className="h-10 bg-muted/40" disabled />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</Label>
                <Input defaultValue={user.email} className="h-10 bg-muted/40" disabled />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Profile changes are managed through your Supabase auth account.</p>
          </CardContent>
        </Card>

        {/* App Install */}
        {isInstallable && (
          <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Download className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">Install Gigans OS</h3>
                  <p className="text-sm text-muted-foreground">Get offline support, faster load times, and native feel.</p>
                </div>
                <Button onClick={handleInstall} className="shrink-0 gap-2">
                  <Smartphone className="w-4 h-4" /> Install
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Appearance */}
        <Section title="Appearance" description="Customize how Gigans OS looks on your device.">
          <SettingRow label="Theme" description="Choose your preferred color scheme">
            <div className="flex items-center gap-1.5 rounded-lg border p-1">
              {[
                { value: 'light', icon: Sun, label: 'Light' },
                { value: 'system', icon: Monitor, label: 'System' },
                { value: 'dark', icon: Moon, label: 'Dark' },
              ].map(({ value, icon: Icon, label }) => (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all",
                    theme === value
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <Icon className="w-3 h-3" /> {label}
                </button>
              ))}
            </div>
          </SettingRow>
        </Section>

        {/* Notifications */}
        <Section title="Notifications" description="Control which notifications you receive.">
          {[
            { key: 'daily', label: 'Daily Mission Reminder', description: 'Remind me to complete my daily mission' },
            { key: 'weekly', label: 'Weekly Summary', description: 'Receive a weekly performance digest' },
            { key: 'achievements', label: 'Achievement Alerts', description: 'Notify me when I earn badges or level up' },
          ].map(({ key, label, description }) => (
            <SettingRow key={key} label={label} description={description}>
              <Switch
                checked={notifications[key as keyof typeof notifications]}
                onCheckedChange={v => setNotifications(prev => ({ ...prev, [key]: v }))}
              />
            </SettingRow>
          ))}
        </Section>

        {/* Security */}
        <Section title="Security" description="Manage your account security settings.">
          <SettingRow label="Two-Factor Authentication" description="Add an extra layer of security">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Managed by Supabase</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </SettingRow>
          <SettingRow label="Password" description="Change your account password">
            <Button variant="outline" size="sm" asChild>
              <a href="/forgot-password">Reset</a>
            </Button>
          </SettingRow>
        </Section>

        {/* Danger */}
        <Card className="border-destructive/20">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-bold flex items-center gap-2 text-destructive">
              <Shield className="w-4 h-4" /> Danger Zone
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <SettingRow label="Sign out of all devices" description="This will end all active sessions">
              <Button variant="destructive" size="sm">Sign Out All</Button>
            </SettingRow>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
