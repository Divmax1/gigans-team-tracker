import React from "react"
import { AlertCircle } from "lucide-react"

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center">
          <div className="bg-destructive/10 p-4 rounded-full text-destructive">
            <AlertCircle className="w-12 h-12" />
          </div>
        </div>
        <h1 className="text-3xl font-heading font-bold">You are offline</h1>
        <p className="text-muted-foreground">
          It looks like you&apos;ve lost your connection. The Gigans OS will automatically reconnect when your internet returns.
        </p>
      </div>
    </div>
  )
}
