import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "critical" | "outline"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-[var(--primary)] text-white shadow": variant === "default",
          "border-transparent bg-[var(--success)]/20 text-[var(--success)]": variant === "success",
          "border-transparent bg-[var(--warning)]/20 text-[var(--warning)]": variant === "warning",
          "border-transparent bg-[var(--critical)]/20 text-[var(--critical)] animate-pulse": variant === "critical",
          "text-foreground": variant === "outline",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
