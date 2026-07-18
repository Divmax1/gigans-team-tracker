"use client"

import { useEffect, useState } from "react"
import { X, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PwaInstallPrompt() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isIOS, setIsIOS] = useState(false)

  useEffect(() => {
    // Check if user is on iOS Safari
    const ua = window.navigator.userAgent
    const webkit = !!ua.match(/WebKit/i)
    const isIOSMobile = !!ua.match(/iPad/i) || !!ua.match(/iPhone/i)
    const isSafari = isIOSMobile && webkit && !ua.match(/CriOS/i)

    // @ts-expect-error non-standard iOS safari property
    if (isSafari && !window.navigator.standalone) {
      setTimeout(() => {
        setIsIOS(true)
        setIsVisible(true)
      }, 0)
    }

    // Capture standard install prompt for Android/Desktop
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsVisible(true)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    
    if (outcome === "accepted") {
      setIsVisible(false)
    }
    setDeferredPrompt(null)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-20 xl:bottom-4 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2rem)] max-w-sm animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-card border shadow-lg rounded-xl p-4 flex items-start gap-4">
        <div className="bg-primary/10 p-2 rounded-lg text-primary">
          <Download className="w-6 h-6" />
        </div>
        <div className="flex-1 space-y-1">
          <h4 className="font-heading font-bold text-sm">Install Gigans OS</h4>
          <p className="text-xs text-muted-foreground">
            {isIOS 
              ? "To install, tap the Share button below and select 'Add to Home Screen'."
              : "Install the app for a faster, offline-capable experience."}
          </p>
          {!isIOS && (
            <Button size="sm" className="mt-2 w-full" onClick={handleInstallClick}>
              Install App
            </Button>
          )}
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-muted-foreground hover:text-foreground p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
