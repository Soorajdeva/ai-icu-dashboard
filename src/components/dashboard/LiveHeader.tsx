"use client"

import { useState, useEffect } from "react"
import { Activity, Hospital } from "lucide-react"

export function LiveHeader({ title = "AI ICU Central Hub" }: { title?: string }) {
  const [time, setTime] = useState(new Date())
  const [syncTime, setSyncTime] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
      setSyncTime((prev) => (prev >= 5 ? 0 : prev + 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-4 mb-1">
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/10 flex items-center justify-center border border-[var(--primary)]/30 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
          <Hospital className="h-8 w-8 text-[var(--primary)] drop-shadow-md" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">{title}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-[var(--foreground)]/80 font-medium bg-[var(--card-bg)]/50 py-1 px-3 rounded-full border border-white/5 w-fit">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[var(--success)] animate-live-pulse shadow-[0_0_8px_var(--success)]" />
              <span className="text-[var(--success)] font-semibold tracking-wide">Live Connected</span>
            </div>
            <span className="opacity-30">•</span>
            <span>{formatDate(time)}</span>
            <span className="opacity-30">•</span>
            <span className="tabular-nums font-mono text-[var(--accent)]">{formatTime(time)}</span>
          </div>
        </div>
      </div>
      <div className="text-xs text-muted-foreground flex items-center gap-2 ml-[72px] opacity-70">
        <Activity className="h-3 w-3" />
        Last Updated: {syncTime} sec ago
      </div>
    </div>
  )
}
