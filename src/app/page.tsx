import { patients } from "@/data/patients"
import { PatientCard } from "@/components/PatientCard"
import { LiveHeader } from "@/components/dashboard/LiveHeader"

export default function Home() {
  const criticalPatients = patients.filter(p => p.status === "Critical")
  const warningPatients = patients.filter(p => p.status === "Warning")
  const normalPatients = patients.filter(p => p.status === "Normal")

  // Sort: Critical first, then Warning, then Normal
  const sortedPatients = [...criticalPatients, ...warningPatients, ...normalPatients]

  return (
    <main className="min-h-screen p-6 md:p-12 lg:p-24 max-w-7xl mx-auto flex flex-col gap-8">
      <header className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-4">
        <LiveHeader title="AI ICU Central Hub" />
        
        <div className="flex gap-4">
          <div className="flex flex-col items-center p-3 rounded-xl bg-[var(--card-bg)] border border-[var(--critical)]/20 shadow-[0_4px_20px_rgba(239,68,68,0.1)] backdrop-blur-md min-w-[90px]">
            <span className="text-3xl font-bold text-[var(--critical)] drop-shadow-md">{criticalPatients.length}</span>
            <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mt-1">Critical</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-xl bg-[var(--card-bg)] border border-[var(--warning)]/20 shadow-[0_4px_20px_rgba(245,158,11,0.05)] backdrop-blur-md min-w-[90px]">
            <span className="text-3xl font-bold text-[var(--warning)] drop-shadow-md">{warningPatients.length}</span>
            <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mt-1">Warning</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-xl bg-[var(--card-bg)] border border-[var(--success)]/20 shadow-[0_4px_20px_rgba(34,197,94,0.05)] backdrop-blur-md min-w-[90px]">
            <span className="text-3xl font-bold text-[var(--success)] drop-shadow-md">{normalPatients.length}</span>
            <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mt-1">Stable</span>
          </div>
        </div>
      </header>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedPatients.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      </section>
    </main>
  )
}
