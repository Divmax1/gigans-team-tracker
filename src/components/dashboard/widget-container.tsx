import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle } from "lucide-react"

interface WidgetContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  isLoading?: boolean
  isError?: boolean
  isEmpty?: boolean
  errorAction?: React.ReactNode
  emptyMessage?: string
  emptyAction?: React.ReactNode
  children: React.ReactNode
  action?: React.ReactNode
}

export function WidgetContainer({
  title,
  description,
  isLoading,
  isError,
  isEmpty,
  errorAction,
  emptyMessage = "No data available",
  emptyAction,
  children,
  action,
  className,
  ...props
}: WidgetContainerProps) {
  return (
    <Card className={className} {...props}>
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {action && <div>{action}</div>}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-3/4" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="bg-destructive/10 p-3 rounded-full mb-4">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
            <h3 className="text-sm font-medium mb-1">Failed to load data</h3>
            <p className="text-xs text-muted-foreground mb-4">There was a problem loading this widget.</p>
            {errorAction}
          </div>
        ) : isEmpty ? (
          <div className="flex flex-col items-center justify-center py-10 text-center border-2 border-dashed rounded-lg bg-muted/20">
            <h3 className="text-sm font-medium mb-1">{emptyMessage}</h3>
            {emptyAction && <div className="mt-4">{emptyAction}</div>}
          </div>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  )
}
