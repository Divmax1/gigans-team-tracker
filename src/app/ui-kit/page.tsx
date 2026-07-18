import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
// Card components removed
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
// Tabs removed
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { StatCard } from "@/components/dashboard/stat-card"
import { CircularProgress } from "@/components/ui/circular-progress"
import { WidgetContainer } from "@/components/dashboard/widget-container"

export default function UIKitPage() {
  return (
    <div className="container mx-auto py-12 space-y-16">
      <div className="space-y-4">
        <h1 className="text-4xl font-heading font-bold">Gigans OS Design System</h1>
        <p className="text-muted-foreground text-lg">
          A comprehensive showcase of the UI Kit primitives and custom dashboard components.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Colors */}
        <section className="space-y-4 col-span-full">
          <h2 className="text-2xl font-bold border-b pb-2">Colors & Branding</h2>
          <div className="flex gap-4">
            <div className="h-24 w-24 rounded-lg bg-primary flex items-end p-2 text-primary-foreground font-semibold">Primary</div>
            <div className="h-24 w-24 rounded-lg bg-accent flex items-end p-2 text-accent-foreground font-semibold">Accent</div>
            <div className="h-24 w-24 rounded-lg bg-success flex items-end p-2 text-white font-semibold">Success</div>
            <div className="h-24 w-24 rounded-lg bg-warning flex items-end p-2 text-white font-semibold">Warning</div>
            <div className="h-24 w-24 rounded-lg bg-danger flex items-end p-2 text-white font-semibold">Danger</div>
            <div className="h-24 w-24 rounded-lg bg-muted flex items-end p-2 text-muted-foreground font-semibold">Muted</div>
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-4 col-span-full">
          <h2 className="text-2xl font-bold border-b pb-2">Typography</h2>
          <div className="space-y-4">
            <h1 className="font-heading text-5xl font-bold">Heading 1 (Outfit)</h1>
            <h2 className="font-heading text-4xl font-semibold">Heading 2 (Outfit)</h2>
            <h3 className="font-heading text-3xl font-medium">Heading 3 (Outfit)</h3>
            <p className="font-sans text-base">Body Text (Geist) - The quick brown fox jumps over the lazy dog.</p>
            <p className="font-sans text-sm text-muted-foreground">Small Text (Geist) - Muted secondary information.</p>
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b pb-2">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </section>

        {/* Inputs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b pb-2">Inputs & Controls</h2>
          <div className="space-y-4 max-w-sm">
            <Input placeholder="Text input..." />
            <div className="flex items-center space-x-2">
              <Checkbox id="terms" />
              <label htmlFor="terms" className="text-sm font-medium leading-none">Accept terms and conditions</label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="airplane-mode" />
              <label htmlFor="airplane-mode" className="text-sm font-medium leading-none">Airplane Mode</label>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} className="w-[60%]" />
          </div>
        </section>

        {/* Badges & Progress */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b pb-2">Badges & Progress</h2>
          <div className="flex gap-2 mb-4">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
          <div className="space-y-4 max-w-sm">
            <Progress value={33} />
            <Progress value={66} className="bg-muted text-success" />
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Custom Dashboard Widgets */}
        <section className="space-y-4 col-span-full">
          <h2 className="text-2xl font-bold border-b pb-2">Custom Dashboard Widgets</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              title="Daily Score" 
              value="85" 
              trend={{ value: 12, label: "from yesterday", isPositive: true }}
            />
            <StatCard 
              title="Current Streak" 
              value="14 Days" 
            />
            <div className="flex items-center justify-center p-6 border rounded-lg bg-card">
              <CircularProgress value={75} size={100} strokeWidth={8} colorClass="text-accent" />
            </div>
          </div>
        </section>

        <section className="space-y-4 col-span-full">
          <h2 className="text-2xl font-bold border-b pb-2">Widget Container States</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <WidgetContainer title="Loading Widget" isLoading={true}>
              Content
            </WidgetContainer>
            <WidgetContainer title="Empty Widget" isEmpty={true} emptyMessage="No activities logged today">
              Content
            </WidgetContainer>
            <WidgetContainer title="Error Widget" isError={true}>
              Content
            </WidgetContainer>
          </div>
        </section>
      </div>
    </div>
  )
}
