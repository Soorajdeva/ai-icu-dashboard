"use client"

import { Patient } from "@/types"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Bell, AlertCircle, CheckCircle2, ShieldCheck, X } from "lucide-react"

export function AlertTimeline({ patient }: { patient: Patient }) {
  const alerts = patient.alerts || []

  return (
    <Card className="h-full flex flex-col bg-[#0F172A] border-white/10 shadow-lg relative overflow-hidden">
      
      {/* Background Glow if critical alarms exist */}
      {alerts.some(a => a.severity === 'Critical') && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--critical)]/10 rounded-bl-full blur-3xl pointer-events-none" />
      )}

      <CardHeader className="py-4 border-b border-white/5 bg-black/20 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-[var(--warning)]/10 flex items-center justify-center border border-[var(--warning)]/20">
              <Bell className="h-4 w-4 text-[var(--warning)] animate-bounce-slight" />
            </div>
            <CardTitle className="text-base font-bold text-white tracking-wide">Alarm Center</CardTitle>
          </div>
          {alerts.length > 0 && (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--critical)]/20 border border-[var(--critical)] text-[11px] font-bold text-[var(--critical)] shadow-[0_0_10px_rgba(239,68,68,0.3)] animate-pulse">
              {alerts.length}
            </span>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="pt-4 flex-1 overflow-y-auto z-10 px-4 pb-4">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground py-8 opacity-80">
            <div className="h-16 w-16 rounded-full bg-[var(--success)]/10 flex items-center justify-center mb-4 border border-[var(--success)]/20">
              <ShieldCheck className="h-8 w-8 text-[var(--success)]" />
            </div>
            <p className="text-sm font-semibold tracking-wider uppercase">No Active Alarms</p>
            <p className="text-xs mt-1 opacity-70">Patient parameters within normal limits</p>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => {
              const isCritical = alert.severity === 'Critical'
              return (
                <div 
                  key={alert.id} 
                  className={`relative p-4 rounded-xl border flex gap-4 backdrop-blur-md overflow-hidden ${
                    isCritical 
                      ? 'bg-[var(--critical)]/10 border-[var(--critical)]/30 shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                      : 'bg-[var(--warning)]/10 border-[var(--warning)]/30 shadow-[0_0_15px_rgba(245,158,11,0.05)]'
                  }`}
                >
                  {/* Status Indicator Line */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${isCritical ? 'bg-[var(--critical)]' : 'bg-[var(--warning)]'}`} />

                  <div className={`mt-0.5 shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${isCritical ? 'bg-[var(--critical)]/20' : 'bg-[var(--warning)]/20'}`}>
                    <AlertCircle className={`h-5 w-5 ${
                      isCritical ? 'text-[var(--critical)] animate-pulse' : 'text-[var(--warning)]'
                    }`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className={`text-[10px] font-bold uppercase tracking-wider mb-1 block ${isCritical ? 'text-[var(--critical)]' : 'text-[var(--warning)]'}`}>
                          {alert.severity} ALARM
                        </span>
                        <p className="text-[15px] font-semibold text-white leading-tight pr-2">
                          {alert.message}
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-muted-foreground bg-black/40 px-2 py-1 rounded-md whitespace-nowrap">
                        {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3 mt-3">
                      <button className="text-xs font-semibold px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-md transition-all border border-white/10 flex items-center gap-1.5 active:scale-95">
                        <CheckCircle2 className="h-3 w-3" />
                        Acknowledge
                      </button>
                      <button className="text-xs font-semibold px-3 py-1.5 text-muted-foreground hover:text-white transition-all flex items-center gap-1.5 active:scale-95">
                        <X className="h-3 w-3" />
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
