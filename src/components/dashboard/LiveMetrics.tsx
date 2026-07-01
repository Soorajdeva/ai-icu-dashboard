"use client"

import { Patient } from "@/types"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Activity, Wind, Thermometer, Droplets } from "lucide-react"
import { motion } from "framer-motion"

export function LiveMetrics({ patient }: { patient: Patient }) {
  const metrics = [
    {
      name: "Heart Rate",
      value: patient.vitals.heartRate,
      unit: "bpm",
      icon: Heart,
      color: "text-[var(--critical)]",
      bgLight: "bg-[var(--critical)]/10",
      border: "border-[var(--critical)]/30",
      status: patient.vitals.heartRate > 100 || patient.vitals.heartRate < 60 ? "critical" : "normal"
    },
    {
      name: "SpO₂",
      value: patient.vitals.spO2,
      unit: "%",
      icon: Activity,
      color: "text-[var(--primary)]",
      bgLight: "bg-[var(--primary)]/10",
      border: "border-[var(--primary)]/30",
      status: patient.vitals.spO2 < 92 ? "critical" : patient.vitals.spO2 < 95 ? "warning" : "normal"
    },
    {
      name: "Resp Rate",
      value: patient.vitals.respiratoryRate,
      unit: "bpm",
      icon: Wind,
      color: "text-[var(--accent)]",
      bgLight: "bg-[var(--accent)]/10",
      border: "border-[var(--accent)]/30",
      status: patient.vitals.respiratoryRate > 25 ? "warning" : "normal"
    },
    {
      name: "Blood Pressure",
      value: `${patient.vitals.bloodPressureSys}/${patient.vitals.bloodPressureDia}`,
      unit: "mmHg",
      icon: Droplets,
      color: "text-[var(--success)]",
      bgLight: "bg-[var(--success)]/10",
      border: "border-[var(--success)]/30",
      status: patient.vitals.bloodPressureSys > 140 || patient.vitals.bloodPressureSys < 90 ? "warning" : "normal"
    },
    {
      name: "Temperature",
      value: patient.vitals.temperature,
      unit: "°C",
      icon: Thermometer,
      color: "text-[var(--warning)]",
      bgLight: "bg-[var(--warning)]/10",
      border: "border-[var(--warning)]/30",
      status: patient.vitals.temperature > 38 ? "warning" : "normal"
    }
  ]

  const getStatusClasses = (status: string, baseBorder: string) => {
    switch (status) {
      case "critical": return "border-[var(--critical)] shadow-[0_0_15px_rgba(239,68,68,0.2)] bg-[var(--critical)]/5"
      case "warning": return "border-[var(--warning)] shadow-[0_0_15px_rgba(245,158,11,0.15)] bg-[var(--warning)]/5"
      default: return `${baseBorder} bg-black/20`
    }
  }

  const getIconAnimation = (name: string, status: string) => {
    if (name === "Heart Rate") return "animate-heartbeat"
    if (status === "critical") return "animate-pulse"
    return ""
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      {metrics.map((metric, i) => (
        <motion.div 
          key={metric.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <Card className={`overflow-hidden h-full transition-all duration-500 border rounded-xl backdrop-blur-md ${getStatusClasses(metric.status, metric.border)}`}>
            <CardContent className="p-4 flex flex-col justify-between h-full relative">
              {metric.status === "critical" && (
                <div className="absolute top-0 right-0 w-full h-1 bg-[var(--critical)] animate-pulse" />
              )}
              {metric.status === "warning" && (
                <div className="absolute top-0 right-0 w-full h-1 bg-[var(--warning)]" />
              )}
              
              <div className="flex items-center justify-between mb-4 z-10 relative">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{metric.name}</span>
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${metric.bgLight}`}>
                  <metric.icon className={`h-4 w-4 ${metric.color} ${getIconAnimation(metric.name, metric.status)}`} />
                </div>
              </div>
              
              <div className="flex items-baseline gap-1.5 z-10 relative">
                <span className={`text-4xl font-bold tracking-tight drop-shadow-md ${metric.status === 'critical' ? 'text-[var(--critical)]' : metric.status === 'warning' ? 'text-[var(--warning)]' : 'text-white'}`}>
                  {metric.value}
                </span>
                <span className="text-xs text-muted-foreground font-semibold uppercase">{metric.unit}</span>
              </div>

              {/* Background Glow */}
              {metric.status === "critical" && (
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[var(--critical)]/20 blur-2xl rounded-full pointer-events-none" />
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
