import type { AlertSeverity } from '@/mockData/alerts'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const styles: Record<AlertSeverity, string> = {
  critical: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
  high: 'bg-orange-500/15 text-orange-600 dark:text-orange-400',
  medium: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  low: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
}

const labels: Record<AlertSeverity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

function SeverityBadge({severity}: {severity: AlertSeverity}) {

  return (
    <Badge className={cn('gap-2 h-7 px-3 rounded-full border-transparent text-[13px] font-semibold', styles[severity])}>
      <span className='size-1.5 rounded-full bg-current'/>
      {labels[severity]}
    </Badge>
  )
}

export default SeverityBadge
