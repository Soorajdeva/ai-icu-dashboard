"use client"

import { use, useEffect } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { patients } from "@/data/patients"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, User, AlertCircle, RefreshCw, Activity } from "lucide-react"
import { LiveMetrics } from "@/components/dashboard/LiveMetrics"
import { WaveformChart } from "@/components/dashboard/WaveformChart"
import { VentilatorControls } from "@/components/dashboard/VentilatorControls"
import { AiRecommendation } from "@/components/dashboard/AiRecommendation"
import { AlertTimeline } from "@/components/dashboard/AlertTimeline"
import { DoctorConsole } from "@/components/dashboard/DoctorConsole"
import { TrendAnalytics } from "@/components/dashboard/TrendAnalytics"
import { motion } from "framer-motion"
import { useState } from "react"

export default function PatientDashboard({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  
  // Initialize with found patient or null
  const initialPatient = patients.find(p => p.id === resolvedParams.id)
  if (!initialPatient) notFound()
    
  const [patient, setPatient] = useState(initialPatient)
  const [time, setTime] = useState(new Date())
  const [syncTime, setSyncTime] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
      setSyncTime((prev) => (prev >= 5 ? 0 : prev + 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [])
  
  const handleSimulateWarning = () => {
    setPatient({
      ...patient,
      status: "Warning",
      vitals: {
        ...patient.vitals,
        spO2: 91,
        heartRate: 115
      },
      alerts: [
        {
          id: `a-${Date.now()}`,
          timestamp: new Date().toISOString(),
          message: "SpO2 dropping, Tachycardia detected",
          severity: "Warning",
          acknowledged: false,
        },
        ...patient.alerts
      ]
    })
  }
  
  const handleRecover = () => {
    setPatient({
      ...patient,
      status: "Normal",
      vitals: {
        ...patient.vitals,
        spO2: 98,
        heartRate: 80
      },
      alerts: []
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
  }

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="flex items-center justify-between max-w-[1800px] mx-auto">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" asChild className="rounded-full hover:bg-white/10">
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/10 flex items-center justify-center border border-[var(--primary)]/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <User className="h-6 w-6 text-[var(--primary)] drop-shadow-md" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">{patient.name}</h1>
                <div className="text-sm text-muted-foreground flex items-center gap-2 font-medium">
                  <span className="text-[var(--primary)] font-bold">{patient.bedNumber}</span>
                  <span className="opacity-50">•</span>
                  <span>{patient.age}y {patient.gender}</span>
                  <span className="opacity-50">•</span>
                  <span className="text-foreground">{patient.diagnosis}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 text-sm text-[var(--foreground)]/80 font-medium bg-[var(--card-bg)]/50 py-1 px-3 rounded-full border border-white/5">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-[var(--success)] animate-live-pulse shadow-[0_0_8px_var(--success)]" />
                  <span className="text-[var(--success)] font-semibold">Live Connected</span>
                </div>
                <span className="opacity-30">•</span>
                <span>{formatDate(time)}</span>
                <span className="opacity-30">•</span>
                <span className="tabular-nums font-mono text-[var(--accent)]">{formatTime(time)}</span>
              </div>
              <Badge 
                variant={patient.status === "Critical" ? "critical" : patient.status === "Warning" ? "warning" : "success"}
                className="px-4 py-1.5 text-sm uppercase tracking-widest font-bold shadow-lg"
              >
                {patient.status}
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1 opacity-70">
              <Activity className="h-3 w-3" />
              Last Updated: {syncTime} sec ago
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Area */}
      <main className="flex-1 p-6 max-w-[1800px] mx-auto w-full flex flex-col gap-6">
        
        {/* Top Row: Live Metrics */}
        <section>
          <LiveMetrics patient={patient} />
        </section>

        {/* Middle Row: Complex Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
          
          {/* Left Column (Main Monitoring) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <WaveformChart />
            
            {/* Prominent AI Clinical Decision Support Panel */}
            <div className="flex-1 min-h-[400px]">
              <AiRecommendation patient={patient} />
            </div>

            <div className="h-[250px]">
              <TrendAnalytics />
            </div>
          </div>

          {/* Right Column (Controls & Comms) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="h-[300px]">
              <VentilatorControls patient={patient} />
            </div>
            <div className="h-[250px]">
              <AlertTimeline patient={patient} />
            </div>
            <div className="flex-1 min-h-[250px]">
              <DoctorConsole />
            </div>
          </div>
        </div>
      </main>

      {/* Floating Demo Controls */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center gap-4 shadow-2xl z-50"
      >
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2">Demo Controls</span>
        <Button variant="outline" size="sm" onClick={handleSimulateWarning} className="border-[var(--warning)]/50 text-[var(--warning)] hover:bg-[var(--warning)]/10 transition-colors">
          <AlertCircle className="mr-2 h-4 w-4" />
          Simulate Warning
        </Button>
        <Button variant="outline" size="sm" onClick={handleRecover} className="border-[var(--success)]/50 text-[var(--success)] hover:bg-[var(--success)]/10 transition-colors">
          <RefreshCw className="mr-2 h-4 w-4" />
          Recover Patient
        </Button>
      </motion.div>
    </div>
  )
}
