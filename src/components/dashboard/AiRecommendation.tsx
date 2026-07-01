"use client"

import { Patient } from "@/types"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { BrainCircuit, AlertTriangle, CheckCircle2, ShieldAlert, Activity, Stethoscope, ArrowRightCircle, Clock } from "lucide-react"

export function AiRecommendation({ patient }: { patient: Patient }) {
  const isCritical = patient.status === "Critical"
  const isWarning = patient.status === "Warning"
  
  const getAiMessage = () => {
    if (isCritical) {
      return {
        priority: "HIGH",
        diagnosis: [
          "Severe Hypoxemia",
          "Possible ARDS Progression"
        ],
        findings: [
          "SpO₂ dropped below safe threshold",
          "Elevated airway pressure",
          "Reduced lung compliance",
          "Increased work of breathing"
        ],
        actions: [
          "Increase FiO₂ to 100%",
          "Increase PEEP to 14 cmH₂O",
          "Repeat ABG within 15 minutes",
          "Obtain Chest X-Ray",
          "Notify ICU Consultant",
          "Monitor SpO₂ continuously"
        ],
        outcome: "High probability of stabilization after intervention.",
        confidence: 94
      }
    } else if (isWarning) {
      return {
        priority: "MEDIUM",
        diagnosis: [
          "Increased Airway Resistance",
          "Possible Bronchospasm"
        ],
        findings: [
          "Trending data shows increasing airway resistance",
          "Elevated Peak Inspiratory Pressure (PIP)",
          "Decreased expiratory flow"
        ],
        actions: [
          "Administer prescribed bronchodilators",
          "Check for secretions / need for suctioning",
          "Consider adjusting rise time",
          "Monitor waveform for auto-PEEP"
        ],
        outcome: "Expected improvement in ventilation mechanics within 30 minutes.",
        confidence: 86
      }
    } else {
      return {
        priority: "LOW",
        diagnosis: [
          "Stable Respiratory Mechanics",
          "Ready for Weaning Assessment"
        ],
        findings: [
          "Current ventilation parameters well matched to patient needs",
          "Weaning readiness score is improving",
          "Stable gas exchange"
        ],
        actions: [
          "Continue current monitoring protocol",
          "Consider spontaneous breathing trial in 4 hours",
          "Maintain current sedation levels"
        ],
        outcome: "High likelihood of successful extubation if trends hold.",
        confidence: 92
      }
    }
  }

  const ai = getAiMessage()
  const now = new Date()

  return (
    <Card className={`h-full flex flex-col relative overflow-hidden bg-[#0F172A] border ${isCritical ? 'border-[var(--critical)]/50 shadow-[0_0_30px_rgba(239,68,68,0.2)]' : isWarning ? 'border-[var(--warning)]/50 shadow-[0_0_30px_rgba(245,158,11,0.2)]' : 'border-[var(--success)]/30 shadow-[0_0_30px_rgba(34,197,94,0.1)]'}`}>
      
      {/* Background Gradient */}
      <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[100px] pointer-events-none opacity-20 -translate-y-1/2 translate-x-1/3 ${isCritical ? 'bg-[var(--critical)]' : isWarning ? 'bg-[var(--warning)]' : 'bg-[var(--success)]'}`} />

      <CardHeader className="py-6 px-8 bg-black/40 border-b border-white/10 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`h-12 w-12 rounded-xl flex items-center justify-center border shadow-lg ${isCritical ? 'bg-[var(--critical)]/20 border-[var(--critical)]/40 text-[var(--critical)]' : isWarning ? 'bg-[var(--warning)]/20 border-[var(--warning)]/40 text-[var(--warning)]' : 'bg-[var(--accent)]/20 border-[var(--accent)]/40 text-[var(--accent)]'}`}>
              <BrainCircuit className="h-7 w-7 drop-shadow-md" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">AI Clinical Decision Support</CardTitle>
              <div className="flex items-center gap-2 mt-1.5 text-xs text-muted-foreground font-medium">
                <Clock className="h-3.5 w-3.5" />
                <span>Generated at: {now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`px-4 py-1.5 rounded-full text-xs font-bold border tracking-wider flex items-center gap-1.5 shadow-md ${isCritical ? 'bg-[var(--critical)]/20 text-[var(--critical)] border-[var(--critical)]/30' : isWarning ? 'bg-[var(--warning)]/20 text-[var(--warning)] border-[var(--warning)]/30' : 'bg-[var(--success)]/20 text-[var(--success)] border-[var(--success)]/30'}`}>
              <ShieldAlert className="h-4 w-4" />
              PRIORITY: {ai.priority}
            </div>
            <div className="px-4 py-1.5 bg-[var(--accent)]/20 text-[var(--accent)] rounded-full text-xs font-bold border border-[var(--accent)]/30 shadow-md">
              {ai.confidence}% Confidence
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 z-10 overflow-y-auto">
        
        {/* Left Column: Diagnosis & Findings */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Stethoscope className="h-5 w-5 text-[var(--primary)]" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Predicted Diagnosis</h3>
            </div>
            <ul className="space-y-3 pl-1">
              {ai.diagnosis.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-[var(--primary)] shrink-0 mt-2 shadow-[0_0_8px_var(--primary)]" />
                  <span className="text-[15px] text-slate-200 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-5 w-5 text-[var(--warning)]" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Clinical Findings</h3>
            </div>
            <ul className="space-y-3 pl-1">
              {ai.findings.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-[var(--warning)] shrink-0 mt-2 shadow-[0_0_8px_var(--warning)]" />
                  <span className="text-[15px] text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Actions & Outcome */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="h-5 w-5 text-[var(--success)]" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Recommended Actions</h3>
            </div>
            <div className="bg-black/30 border border-white/5 rounded-xl p-5 shadow-inner">
              <ul className="space-y-4">
                {ai.actions.map((action, i) => (
                  <li key={i} className="flex items-start gap-3 group">
                    <CheckCircle2 className="h-5 w-5 text-[var(--success)] shrink-0 mt-0.5 opacity-80 group-hover:opacity-100 transition-opacity" />
                    <span className="text-[15px] font-medium text-slate-200">{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <ArrowRightCircle className="h-5 w-5 text-[var(--accent)]" />
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Expected Outcome</h3>
            </div>
            <div className="pl-7">
              <p className="text-[15px] text-slate-300 italic border-l-2 border-[var(--accent)]/50 pl-4 py-1">
                "{ai.outcome}"
              </p>
            </div>
          </div>
        </div>
        
      </CardContent>
    </Card>
  )
}
