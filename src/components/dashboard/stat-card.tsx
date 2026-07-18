import { Card, CardContent } from "@/components/ui/card"
import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: ReactNode
  trend?: { value: number; label: string; isPositive: boolean }
  className?: string
  valueClassName?: string
}

export function StatCard({ title, value, subtitle, icon, trend, className, valueClassName }: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
            <div className="flex items-baseline space-x-2">
              <h2 className={cn("text-4xl font-bold font-heading", valueClassName)}>{value}</h2>
              {subtitle && <span className="text-sm font-medium text-muted-foreground">{subtitle}</span>}
            </div>
            {trend && (
              <p className="text-xs font-medium mt-2">
                <span className={trend.isPositive ? "text-success" : "text-destructive"}>
                  {trend.isPositive ? "+" : "-"}{trend.value}%
                </span>
                <span className="text-muted-foreground ml-1">{trend.label}</span>
              </p>
            )}
          </div>
          {icon && (
            <div className="p-3 bg-muted rounded-xl text-primary">
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
