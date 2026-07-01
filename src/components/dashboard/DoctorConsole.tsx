"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { MessageSquare, Send, Stethoscope, Bot, UserRound, Mic } from "lucide-react"

export function DoctorConsole() {
  return (
    <Card className="h-full flex flex-col bg-[#0F172A] border-white/10 shadow-lg">
      <CardHeader className="py-4 border-b border-white/5 bg-black/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center border border-[var(--primary)]/20">
              <MessageSquare className="h-4 w-4 text-[var(--primary)]" />
            </div>
            <CardTitle className="text-base font-bold text-white tracking-wide">Care Team Log</CardTitle>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold bg-white/5 px-2 py-1 rounded border border-white/5">
            Shift: Morning
          </span>
        </div>
      </CardHeader>
      
      <CardContent className="pt-4 flex-1 flex flex-col p-4 bg-black/10">
        <div className="flex-1 overflow-y-auto space-y-5 mb-4 pr-2 custom-scrollbar">
          
          <div className="flex gap-3">
            <div className="h-9 w-9 rounded-full bg-[var(--primary)]/20 flex items-center justify-center text-[var(--primary)] border border-[var(--primary)]/30 shadow-[0_0_10px_rgba(59,130,246,0.15)] shrink-0">
              <Stethoscope className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm font-bold text-white">Dr. Selvam</span>
                <span className="text-[10px] text-muted-foreground font-medium">10:45 AM</span>
              </div>
              <div className="text-sm text-slate-300 leading-relaxed bg-black/40 p-3 rounded-xl rounded-tl-sm border border-white/5 shadow-inner">
                Adjusted PEEP from 8 to 10 cmH₂O. Monitor for improvement in SpO₂. Let me know if peak pressure exceeds 35.
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="h-9 w-9 rounded-full bg-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)] border border-[var(--accent)]/30 shadow-[0_0_10px_rgba(139,92,246,0.15)] shrink-0">
              <Bot className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm font-bold text-[var(--accent)]">AI Assistant</span>
                <span className="text-[10px] text-[var(--accent)]/50 font-medium">11:15 AM</span>
              </div>
              <div className="text-sm text-slate-300 leading-relaxed bg-[var(--accent)]/5 p-3 rounded-xl rounded-tl-sm border border-[var(--accent)]/10 shadow-inner">
                SpO₂ stabilized at 95% following PEEP adjustment. Compliance improved by 12%. No alarms triggered in the last 30 minutes.
              </div>
            </div>
          </div>
          
          <div className="flex gap-3 flex-row-reverse">
            <div className="h-9 w-9 rounded-full bg-slate-600/30 flex items-center justify-center text-slate-300 border border-slate-500/30 shadow-[0_0_10px_rgba(255,255,255,0.05)] shrink-0">
              <UserRound className="h-4 w-4" />
            </div>
            <div className="flex-1 flex flex-col items-end">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-[10px] text-muted-foreground font-medium">12:30 PM</span>
                <span className="text-sm font-bold text-white">You</span>
              </div>
              <div className="text-sm text-slate-200 leading-relaxed bg-[var(--primary)]/20 p-3 rounded-xl rounded-tr-sm border border-[var(--primary)]/30 shadow-inner text-right">
                Patient appears comfortable. Preparing for next ABG draw.
              </div>
            </div>
          </div>

        </div>

        <div className="relative mt-auto pt-2 border-t border-white/5">
          <input 
            type="text" 
            placeholder="Add clinical note..." 
            className="w-full bg-black/60 border border-white/10 rounded-xl pl-4 pr-24 py-3 text-sm focus:outline-none focus:border-[var(--primary)]/50 transition-colors text-white placeholder:text-muted-foreground/70"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 mt-1">
            <button className="h-8 w-8 rounded-md flex items-center justify-center text-muted-foreground hover:bg-white/10 hover:text-white transition-all">
              <Mic className="h-4 w-4" />
            </button>
            <button className="h-8 w-8 rounded-md bg-[var(--primary)]/20 border border-[var(--primary)]/30 flex items-center justify-center text-[var(--primary)] hover:bg-[var(--primary)]/40 hover:text-white transition-all shadow-[0_0_10px_rgba(59,130,246,0.1)]">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
