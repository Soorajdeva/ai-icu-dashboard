"use client"

import { useEffect, useState } from "react"
import { generateTrendData } from "@/data/patients"
import { TrendDataPoint } from "@/types"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { BarChart2 } from "lucide-react"

export function TrendAnalytics() {
  const [isMounted, setIsMounted] = useState(false)
  const [data, setData] = useState<TrendDataPoint[]>([])

  useEffect(() => {
    const initData = async () => {
      setIsMounted(true)
      setData(generateTrendData())
    }
    initData()
  }, [])

  if (!isMounted) {
    return (
      <Card variant="glass" className="h-full flex flex-col items-center justify-center min-h-[250px]">
        <BarChart2 className="h-8 w-8 text-[var(--accent)] animate-pulse mb-4" />
        <p className="text-sm text-muted-foreground">Loading trends...</p>
      </Card>
    )
  }

  return (
    <Card variant="glass" className="h-full">
      <CardHeader className="py-4">
        <div className="flex items-center gap-2">
          <BarChart2 className="h-4 w-4 text-muted-foreground" />
          <CardTitle className="text-sm font-medium">24h Vital Trends</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-0 h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={10} tickMargin={10} />
            <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} domain={['dataMin - 10', 'dataMax + 10']} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ fontSize: '12px' }}
              labelStyle={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Line type="monotone" name="Heart Rate" dataKey="heartRate" stroke="var(--critical)" strokeWidth={2} dot={false} />
            <Line type="monotone" name="SpO2" dataKey="spO2" stroke="var(--primary)" strokeWidth={2} dot={false} />
            <Line type="monotone" name="Resp Rate" dataKey="respiratoryRate" stroke="var(--accent)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
