"use client"

import { Patient } from "@/types"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Activity, Heart, Wind, AlertTriangle, ArrowRight, Bell } from "lucide-react"
import Link from "next/link"

export function PatientCard({ patient }: { patient: Patient }) {
  const isCritical = patient.status === "Critical"
  const isWarning = patient.status === "Warning"

  const getBorderColor = () => {
    if (isCritical) return "border-[var(--critical)]/40 shadow-[0_0_15px_rgba(239,68,68,0.15)]"
    if (isWarning) return "border-[var(--warning)]/40 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
    return "border-[var(--success)]/20 shadow-[0_0_15px_rgba(34,197,94,0.05)]"
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Critical": return "critical"
      case "Warning": return "warning"
      case "Normal": return "success"
      default: return "default"
    }
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <Card className={`h-full flex flex-col relative overflow-hidden bg-[var(--card-bg)] transition-all duration-300 ${getBorderColor()}`}>
        {isCritical && (
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--critical)]/10 rounded-bl-full blur-3xl pointer-events-none" />
        )}
        {isWarning && (
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--warning)]/10 rounded-bl-full blur-3xl pointer-events-none" />
        )}
        
        <CardHeader className="pb-3 pt-4 px-4 border-b border-white/5 bg-black/10">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="text-xs text-[var(--primary)] font-bold tracking-wider mb-1 uppercase">{patient.bedNumber}</div>
              <CardTitle className="text-lg font-bold text-white drop-shadow-sm">{patient.name}</CardTitle>
              <div className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1.5 font-medium">
                <span>{patient.age}y</span>
                <span className="opacity-50">•</span>
                <span>{patient.gender}</span>
                <span className="opacity-50">•</span>
                <span className="truncate max-w-[120px]" title={patient.diagnosis}>{patient.diagnosis}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge variant={getStatusBadgeVariant(patient.status)} className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-bold">
                {patient.status}
              </Badge>
              {patient.alerts.length > 0 && (
                <div className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center justify-center ${isCritical ? 'bg-[var(--critical)]/20 text-[var(--critical)]' : 'bg-[var(--warning)]/20 text-[var(--warning)]'}`}>
                  <Bell className="h-3 w-3 animate-pulse" />
                  {patient.alerts.length}
                </div>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 px-4 py-4">
          <div className="grid grid-cols-2 gap-y-4 gap-x-2">
            {/* Vitals Summary */}
            <div className="flex items-center gap-3 bg-black/20 p-2 rounded-lg border border-white/5">
              <div className="h-8 w-8 rounded-full bg-[var(--critical)]/10 flex items-center justify-center">
                <Heart className={`h-4 w-4 text-[var(--critical)] ${isCritical ? 'animate-heartbeat' : ''}`} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">HR</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-bold text-white">{patient.vitals.heartRate}</span>
                  <span className="text-[9px] text-muted-foreground">bpm</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-black/20 p-2 rounded-lg border border-white/5">
              <div className="h-8 w-8 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
                <Activity className="h-4 w-4 text-[var(--primary)]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">SpO2</span>
                <div className="flex items-baseline gap-1">
                  <span className={`text-base font-bold ${patient.vitals.spO2 < 90 ? 'text-[var(--critical)]' : 'text-white'}`}>{patient.vitals.spO2}</span>
                  <span className="text-[9px] text-muted-foreground">%</span>
                </div>
              </div>
            </div>

            {/* Ventilator Summary */}
            <div className="flex items-center gap-3 bg-black/20 p-2 rounded-lg border border-white/5">
              <div className="h-8 w-8 rounded-full bg-[var(--accent)]/10 flex items-center justify-center">
                <Wind className="h-4 w-4 text-[var(--accent)]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Mode</span>
                <span className="text-sm font-bold text-white">{patient.ventilator.mode}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 bg-black/20 p-2 rounded-lg border border-white/5">
              <div className="h-8 w-8 rounded-full bg-[var(--teal)]/10 flex items-center justify-center text-[var(--teal)] font-bold text-[10px]">
                PIP
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Pressure</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-bold text-white">{patient.ventilator.pip}</span>
                  <span className="text-[9px] text-muted-foreground">cmH2O</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="pt-0 pb-4 px-4">
          <Button asChild className="w-full bg-[var(--primary)]/10 hover:bg-[var(--primary)]/20 text-[var(--primary)] border border-[var(--primary)]/20 transition-all group" variant="outline" size="sm">
            <Link href={`/patient/${patient.id}`}>
              View Dashboard
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
