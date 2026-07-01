"use client"

import { Patient } from "@/types"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Settings, Sliders, Settings2 } from "lucide-react"

export function VentilatorControls({ patient }: { patient: Patient }) {
  const v = patient.ventilator;

  // Calculate approximate I:E Ratio
  const tTotal = 60 / v.respiratoryRate;
  const tE = tTotal - v.ti;
  const ieRatio = `1:${(tE / v.ti).toFixed(1)}`;

  return (
    <Card className="h-full bg-[#0F172A] border-white/10 shadow-lg flex flex-col">
      <CardHeader className="py-4 border-b border-white/5 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center border border-[var(--primary)]/20">
            <Settings2 className="h-4 w-4 text-[var(--primary)]" />
          </div>
          <CardTitle className="text-base font-bold text-white tracking-wide">Ventilator Parameters</CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 p-4 flex flex-col gap-5 overflow-y-auto">
        <div className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5 shadow-inner">
          <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Active Mode</span>
          <span className="font-bold text-[var(--primary)] bg-[var(--primary)]/10 px-4 py-1.5 rounded-md text-sm border border-[var(--primary)]/20 shadow-[0_0_10px_rgba(59,130,246,0.15)] tracking-wider">
            {v.mode}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
          
          {/* Main Controls */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
              <span className="text-muted-foreground">FiO₂</span>
              <span className="text-[var(--accent)]">{v.fio2}%</span>
            </div>
            <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-[var(--accent)] rounded-full shadow-[0_0_8px_var(--accent)]" style={{ width: `${v.fio2}%` }} />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
              <span className="text-muted-foreground">PEEP</span>
              <span className="text-[var(--primary)]">{v.peep} <span className="text-[9px] opacity-70">cmH₂O</span></span>
            </div>
            <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-[var(--primary)] rounded-full shadow-[0_0_8px_var(--primary)]" style={{ width: `${(v.peep / 20) * 100}%` }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
              <span className="text-muted-foreground">Target Vt</span>
              <span className="text-white">{v.targetTidalVolume} <span className="text-[9px] opacity-70">mL</span></span>
            </div>
            <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-slate-300 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.5)]" style={{ width: `${(v.targetTidalVolume / 800) * 100}%` }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
              <span className="text-muted-foreground">PIP Limit</span>
              <span className="text-[var(--warning)]">{v.pipLimit} <span className="text-[9px] opacity-70">cmH₂O</span></span>
            </div>
            <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-[var(--warning)] rounded-full shadow-[0_0_8px_var(--warning)]" style={{ width: `${(v.pipLimit / 40) * 100}%` }} />
            </div>
          </div>
          
        </div>
        
        {/* Advanced Settings Grid */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
          <div className="bg-black/30 rounded-lg p-2 border border-white/5 text-center">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold mb-1">T_insp</div>
            <div className="text-sm font-bold text-white">{v.ti.toFixed(1)} <span className="text-[10px] font-normal text-muted-foreground">s</span></div>
          </div>
          <div className="bg-black/30 rounded-lg p-2 border border-white/5 text-center">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold mb-1">I:E Ratio</div>
            <div className="text-sm font-bold text-white">{ieRatio}</div>
          </div>
          <div className="bg-black/30 rounded-lg p-2 border border-white/5 text-center">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold mb-1">Trigger</div>
            <div className="text-sm font-bold text-white">{v.triggerType}</div>
          </div>
        </div>

      </CardContent>
    </Card>
  )
}
