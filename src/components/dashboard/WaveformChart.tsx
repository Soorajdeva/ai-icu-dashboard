"use client"

import { useEffect, useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { Activity } from "lucide-react"

export function WaveformChart() {
  const [isMounted, setIsMounted] = useState(false)
  const [data, setData] = useState<{time: number, pressure: number, flow: number, volume: number}[]>([])

  useEffect(() => {
    let t = 0;
    
    // Pre-fill initial data
    const initialData = [];
    for (let i = 0; i < 100; i++) {
      t += 0.1;
      const breathCycle = Math.sin(t * Math.PI * 0.5);
      let pressure = breathCycle > 0 ? 20 + 2 * Math.sin(t * Math.PI * 5) : 5 + 15 * Math.exp(breathCycle * 5);
      let flow = breathCycle > 0 ? 60 * Math.cos(t * Math.PI * 0.25) : -40 * Math.exp(breathCycle * 2);
      let volume = breathCycle > 0 ? 500 * Math.sin(t * Math.PI * 0.25) : 0;
      
      initialData.push({
        time: t,
        pressure: Math.max(0, pressure + (Math.random() * 2 - 1)),
        flow: flow + (Math.random() * 4 - 2),
        volume: Math.max(0, volume + (Math.random() * 10 - 5))
      });
    }
    setData(initialData);
    setIsMounted(true);

    const interval = setInterval(() => {
      t += 0.1;
      const breathCycle = Math.sin(t * Math.PI * 0.5);
      
      let pressure = 5;
      if (breathCycle > 0) {
        pressure = 20 + 2 * Math.sin(t * Math.PI * 5);
      } else {
        pressure = 5 + 15 * Math.exp(breathCycle * 5); 
      }
      
      let flow = 0;
      if (breathCycle > 0) {
        flow = 60 * Math.cos(t * Math.PI * 0.25);
      } else {
        flow = -40 * Math.exp(breathCycle * 2);
      }
      
      let volume = 0;
      if (breathCycle > 0) {
        volume = 500 * Math.sin(t * Math.PI * 0.25);
      }

      const newPoint = {
        time: t,
        pressure: Math.max(0, pressure + (Math.random() * 2 - 1)),
        flow: flow + (Math.random() * 4 - 2),
        volume: Math.max(0, volume + (Math.random() * 10 - 5))
      };

      setData(prev => [...prev.slice(1), newPoint]);
    }, 100);
    
    return () => clearInterval(interval)
  }, [])

  if (!isMounted) {
    return (
      <Card className="h-[400px] flex flex-col items-center justify-center bg-black/40 border-white/5">
        <Activity className="h-8 w-8 text-[var(--primary)] animate-pulse mb-4" />
        <p className="text-sm text-muted-foreground">Initializing waveforms...</p>
      </Card>
    )
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/80 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-xl">
          <p className="text-[10px] text-muted-foreground mb-1 font-mono">T: {label.toFixed(1)}s</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: entry.color }} />
              {entry.name}: {entry.value.toFixed(1)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="h-full flex flex-col bg-[#0F172A] border-white/10 shadow-lg">
      <CardHeader className="py-4 border-b border-white/5 bg-black/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center border border-[var(--accent)]/20">
              <Activity className="h-4 w-4 text-[var(--accent)] animate-pulse" />
            </div>
            <CardTitle className="text-base font-bold text-white tracking-wide">Real-time Waveforms</CardTitle>
          </div>
          <div className="flex gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[var(--primary)]" />Pressure</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[var(--success)]" />Flow</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[var(--accent)]" />Volume</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-4 pt-4 space-y-4 flex flex-col justify-between">
        
        {/* Pressure Waveform */}
        <div className="flex-1 relative border border-white/5 rounded-lg bg-black/40 overflow-hidden group">
          <div className="absolute top-2 left-3 text-xs font-bold text-[var(--primary)]/70 tracking-widest uppercase z-10 transition-opacity group-hover:opacity-100">PAW (cmH₂O)</div>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 15, right: 0, left: -20, bottom: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="time" hide domain={['dataMin', 'dataMax']} type="number" />
              <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} domain={[0, 40]} tickCount={5} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="pressure" name="Pressure" stroke="var(--primary)" strokeWidth={2} dot={false} isAnimationActive={false} style={{ filter: 'drop-shadow(0 0 4px var(--primary))' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Flow Waveform */}
        <div className="flex-1 relative border border-white/5 rounded-lg bg-black/40 overflow-hidden group">
          <div className="absolute top-2 left-3 text-xs font-bold text-[var(--success)]/70 tracking-widest uppercase z-10 transition-opacity group-hover:opacity-100">Flow (L/min)</div>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 15, right: 0, left: -20, bottom: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="time" hide domain={['dataMin', 'dataMax']} type="number" />
              <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} domain={[-60, 60]} tickCount={5} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="flow" name="Flow" stroke="var(--success)" strokeWidth={2} dot={false} isAnimationActive={false} style={{ filter: 'drop-shadow(0 0 4px var(--success))' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Volume Waveform */}
        <div className="flex-1 relative border border-white/5 rounded-lg bg-black/40 overflow-hidden group">
          <div className="absolute top-2 left-3 text-xs font-bold text-[var(--accent)]/70 tracking-widest uppercase z-10 transition-opacity group-hover:opacity-100">Volume (mL)</div>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 15, right: 0, left: -20, bottom: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="time" hide domain={['dataMin', 'dataMax']} type="number" />
              <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} domain={[0, 600]} tickCount={5} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="volume" name="Volume" stroke="var(--accent)" strokeWidth={2} dot={false} isAnimationActive={false} style={{ filter: 'drop-shadow(0 0 4px var(--accent))' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
