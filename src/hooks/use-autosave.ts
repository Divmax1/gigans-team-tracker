import { useState, useEffect, useRef, useCallback } from 'react'

export function useAutosave<T>(
  data: T,
  onSave: (data: T) => Promise<void>,
  delayMs = 2000
) {
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error' | 'offline'>('idle')
  const dataRef = useRef(data)
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const performSave = useCallback(async () => {
    setSaveStatus('saving')
    try {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        throw new Error('Offline')
      }
      await onSave(dataRef.current)
      setSaveStatus('saved')
    } catch (_e) {
      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine
      setSaveStatus(isOffline ? 'offline' : 'error')
      
      try {
        const queueStr = localStorage.getItem('offlineQueue')
        const queue = queueStr ? JSON.parse(queueStr) : []
        queue.push({
          timestamp: new Date().toISOString(),
          type: 'autosave',
          payload: dataRef.current
        })
        localStorage.setItem('offlineQueue', JSON.stringify(queue))
      } catch (err) {
        console.error('Failed to write to offline queue', err)
      }
    }
  }, [onSave])
  
  useEffect(() => {
    dataRef.current = data
    
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }
    
    saveTimeoutRef.current = setTimeout(() => {
      performSave()
    }, delayMs)
    
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
    }
  }, [data, delayMs, performSave])

  useEffect(() => {
    const handleOnline = async () => {
      setSaveStatus('saving')
      const queueStr = localStorage.getItem('offlineQueue')
      if (queueStr) {
        try {
          const queue = JSON.parse(queueStr)
          if (queue.length > 0) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const latestAutosave = queue.filter((i: any) => i.type === 'autosave').pop()
            if (latestAutosave) {
               await onSave(latestAutosave.payload)
            }
            localStorage.removeItem('offlineQueue')
          }
        } catch (_e) {
          console.error('Sync failed', _e)
        }
      }
      setSaveStatus('saved')
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleOnline)
      return () => window.removeEventListener('online', handleOnline)
    }
  }, [onSave])

  return { saveStatus, forceSave: performSave }
}
