import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { AlertSeverity } from '@/mockData/alerts'

type SeverityBadgeProps = {
  severity: AlertSeverity
  className?: string
}

const SEVERITY_CONFIG: Record<
  AlertSeverity,
  { label: string; badge: string; dot: string }
> = {
  critical: {
    label: 'Critical',
    badge: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    dot: 'bg-rose-500',
  },
  high: {
    label: 'High',
    badge: 'bg-orange-500/15 text-orange-600 dark:text-orange-400',
    dot: 'bg-orange-500',
  },
  medium: {
    label: 'Medium',
    badge: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  low: {
    label: 'Low',
    badge: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    dot: 'bg-sky-500',
  },
}

function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  const config = SEVERITY_CONFIG[severity]

  return (
    <Badge
      className={cn(
        'h-7 gap-2 rounded-full border-transparent px-3 text-xs font-semibold',
        config.badge,
        className
      )}
    >
      <span className={cn('size-1.5 rounded-full', config.dot)} />
      {config.label}
    </Badge>
  )
}

export default SeverityBadge