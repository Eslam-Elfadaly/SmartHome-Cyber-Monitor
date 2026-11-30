import { Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { InsightKind, InsightsType } from '@/mockData/insights'

type InsightCardProps = {
  insight: InsightsType
  isApplying: boolean
  onApply: (id: string) => void
  onDismiss: (id: string) => void
}

const KIND_CONFIG: Record<
  InsightKind,
  { label: string; badge: string; dot: string }
> = {
  anomaly: {
    label: 'Anomaly detected',
    badge: 'bg-amber-500/15 text-amber-500 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  risk_summary: {
    label: 'Risk summary',
    badge: 'bg-orange-500/15 text-orange-500 dark:text-orange-400',
    dot: 'bg-orange-500',
  },
  recommendation: {
    label: 'Recommendation',
    badge: 'bg-sky-500/15 text-sky-500 dark:text-sky-400',
    dot: 'bg-sky-500',
  },
}

function formatInsightTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime()
  const diffMins = Math.max(0, Math.floor(diffMs / 60_000))

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins} min ago`

  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours} h ago`

  return `${Math.floor(diffHours / 24)} d ago`
}

function InsightCard({
  insight,
  isApplying,
  onApply,
  onDismiss,
}: InsightCardProps) {
  const kindStyle = KIND_CONFIG[insight.kind]

  return (
    <div className="flex flex-col justify-between gap-5 rounded-3xl border border-border bg-card p-6">
      <div className="flex flex-col gap-4">
        {/* Top Row: Kind Badge + Timestamp */}
        <div className="flex items-center justify-between gap-2">
          <Badge
            className={cn(
              'h-7 gap-2 rounded-full border-transparent px-3 text-xs font-semibold',
              kindStyle.badge
            )}
          >
            <span className={cn('size-1.5 rounded-full', kindStyle.dot)} />
            {kindStyle.label}
          </Badge>

          <span className="text-xs text-muted-foreground">
            {formatInsightTime(insight.createdAt)}
          </span>
        </div>

        {/* Title & Description */}
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-bold leading-snug text-foreground">
            {insight.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {insight.description}
          </p>
        </div>

        {/* Confidence Bar */}
        <div className="flex items-center gap-3 pt-1">
          <span className="text-xs text-muted-foreground">Confidence</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${insight.confidence}%` }}
            />
          </div>
          <span className="text-xs font-bold text-foreground">
            {insight.confidence}%
          </span>
        </div>

        {/* Affected Device */}
        <p className="text-xs text-muted-foreground">
          Affected device:{' '}
          <span className="font-semibold text-foreground">
            {insight.deviceName}
          </span>
        </p>
      </div>

      {/* Footer Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {insight.applied ? (
          <Badge className="h-10 gap-1.5 rounded-full border-transparent bg-emerald-500/15 px-5 text-xs font-semibold text-emerald-500 dark:text-emerald-400">
            <Check className="size-3.5" />
            Applied
          </Badge>
        ) : (
          <Button
            type="button"
            disabled={isApplying}
            onClick={() => onApply(insight.id)}
            className="h-10 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground shadow-[0_4px_16px_rgba(28,156,240,0.3)] hover:bg-primary/90"
          >
            {insight.actionLabel}
          </Button>
        )}

        <Button
          type="button"
          variant="outline"
          disabled={isApplying}
          onClick={() => onDismiss(insight.id)}
          className="h-10 rounded-full border-border bg-muted/60 px-5 text-xs font-semibold hover:bg-muted"
        >
          Dismiss
        </Button>
      </div>
    </div>
  )
}

export default InsightCard