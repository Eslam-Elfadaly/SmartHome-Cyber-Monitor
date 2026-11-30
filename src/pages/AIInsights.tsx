import { useMemo, useState } from 'react'
import { Sparkles } from 'lucide-react'
import InsightCard from '@/components/insights/InsightCard'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useApplyInsight, useInsights } from '@/Hooks/API_Hooks/useInsights'
import { cn } from '@/lib/utils'
import type { ForecastSlotType } from '@/mockData/insights'

function getForecastBlockStyle(slot: ForecastSlotType): string {
  if (slot.label === 'Highest') {
    return 'bg-primary shadow-[0_0_24px_rgba(28,156,240,0.35)]'
  }
  if (slot.level === 'high') {
    return 'bg-primary/45'
  }
  if (slot.level === 'medium') {
    return 'bg-primary/20'
  }
  return 'bg-muted/80'
}

function Insights() {
  const { data, isLoading, isError } = useInsights()
  const { mutate: applyInsight } = useApplyInsight()

  const [applyingId, setApplyingId] = useState<string | null>(null)
  const [dismissedIds, setDismissedIds] = useState<string[]>([])

  const visibleInsights = useMemo(() => {
    const list = data?.insights ?? []
    return list.filter((item) => !dismissedIds.includes(item.id))
  }, [data?.insights, dismissedIds])

  const counts = useMemo(() => {
    let anomalies = 0
    let riskSummary = 0
    let recommendation = 0
    let needAction = 0

    for (const item of visibleInsights) {
      if (item.kind === 'anomaly') anomalies += 1
      else if (item.kind === 'risk_summary') riskSummary += 1
      else if (item.kind === 'recommendation') recommendation += 1

      if (!item.applied) needAction += 1
    }

    return { anomalies, riskSummary, recommendation, needAction }
  }, [visibleInsights])

  const handleApply = (id: string) => {
    setApplyingId(id)
    applyInsight(id, {
      onSettled: () => setApplyingId(null),
    })
  }

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => [...prev, id])
  }

  const forecast = data?.forecast ?? []
  const forecastConfidence = data?.forecastConfidence ?? 0

  return (
    <div className="flex flex-col gap-6">
      {/* Top Summary Banner */}
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/15 via-card to-card p-6 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/15 text-primary">
            <Sparkles className="size-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {isLoading
                ? 'Analyzing network traffic...'
                : `${visibleInsights.length} insights found, ${counts.needAction} need action`}
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Based on the last 30 days of traffic across your 14 devices.
            </p>
          </div>
        </div>

        {/* Category Counters */}
        <div className="flex flex-wrap items-center gap-8">
          <div>
            <p className="text-2xl font-bold text-foreground">
              {counts.anomalies}
            </p>
            <p className="text-xs text-muted-foreground">Anomalies</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {counts.riskSummary}
            </p>
            <p className="text-xs text-muted-foreground">Risk summary</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {counts.recommendation}
            </p>
            <p className="text-xs text-muted-foreground">Recommendation</p>
          </div>
        </div>
      </div>

      {/* Insight Cards 2-Column Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-72 w-full rounded-3xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-3xl border border-rose-500/30 bg-card p-8 text-center text-sm text-rose-400">
          Failed to load AI insights. Please try again.
        </div>
      ) : visibleInsights.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-10 text-center">
          <p className="text-base font-semibold">All caught up</p>
          <p className="mt-1 text-sm text-muted-foreground">
            No active AI insights require attention right now.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {visibleInsights.map((insight) => (
            <InsightCard
              key={insight.id}
              insight={insight}
              isApplying={applyingId === insight.id}
              onApply={handleApply}
              onDismiss={handleDismiss}
            />
          ))}
        </div>
      )}

      {/* Bottom 24-Hour Prediction Card */}
      <div className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Badge className="h-7 gap-2 rounded-full border-transparent bg-violet-500/15 px-3 text-xs font-semibold text-violet-500 dark:text-violet-400">
              <span className="size-1.5 rounded-full bg-violet-500" />
              Prediction
            </Badge>
            <h3 className="text-base font-bold text-foreground">
              Expected attack risk over the next 24 hours
            </h3>
          </div>

          <span className="text-xs text-muted-foreground">
            Estimate · {forecastConfidence}% confidence
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {forecast.map((slot) => (
            <div key={slot.slot} className="flex flex-col gap-2">
              <div
                className={cn(
                  'h-12 w-full rounded-xl transition-colors',
                  getForecastBlockStyle(slot)
                )}
              />
              <span
                className={cn(
                  'text-xs',
                  slot.label === 'Highest'
                    ? 'font-semibold text-foreground'
                    : 'text-muted-foreground'
                )}
              >
                {slot.slot} · {slot.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Insights