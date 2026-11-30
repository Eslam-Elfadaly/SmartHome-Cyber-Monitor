import SeverityBadge from '@/components/Alerts/SeverityBadge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { AlertsType, AlertStatus } from '@/mockData/alerts'

type AlertsTableProps = {
  alerts: AlertsType[]
  mutatingId: string | null
  onStatusChange: (id: string, status: AlertStatus) => void
}

const STATUS_CONFIG: Record<
  AlertStatus,
  { label: string; badge: string; dot: string }
> = {
  new: {
    label: 'New',
    badge: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    dot: 'bg-sky-500',
  },
  acknowledged: {
    label: 'Acknowledged',
    badge: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    dot: 'bg-violet-500',
  },
  resolved: {
    label: 'Resolved',
    badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
}

function formatAlertTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime()
  const diffMins = Math.max(0, Math.floor(diffMs / 60_000))

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins} min ago`

  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours} h ago`

  const date = new Date(isoDate)
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)

  const timeStr = date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })

  if (date.toDateString() === yesterday.toDateString()) {
    return `Yesterday, ${timeStr}`
  }

  return `${date.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ${timeStr}`
}

function AlertsTable({ alerts, mutatingId, onStatusChange }: AlertsTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border text-xs font-medium text-muted-foreground">
            <th className="px-6 py-4 font-medium">Severity</th>
            <th className="px-6 py-4 font-medium">Alert</th>
            <th className="px-6 py-4 font-medium">Device</th>
            <th className="px-6 py-4 font-medium">Time</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {alerts.map((alert) => {
            const statusStyle = STATUS_CONFIG[alert.status]
            const isUpdating = mutatingId === alert.id

            return (
              <tr
                key={alert.id}
                className="transition-colors hover:bg-muted/30"
              >
                {/* Severity */}
                <td className="whitespace-nowrap px-6 py-4">
                  <SeverityBadge severity={alert.severity} />
                </td>

                {/* Alert Title */}
                <td className="max-w-xs px-6 py-4 font-semibold text-foreground">
                  {alert.title}
                </td>

                {/* Device */}
                <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">
                  {alert.deviceName}
                </td>

                {/* Time */}
                <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">
                  {formatAlertTime(alert.createdAt)}
                </td>

                {/* Status */}
                <td className="whitespace-nowrap px-6 py-4">
                  <Badge
                    className={cn(
                      'h-7 gap-2 rounded-full border-transparent px-3 text-xs font-semibold',
                      statusStyle.badge
                    )}
                  >
                    <span
                      className={cn('size-1.5 rounded-full', statusStyle.dot)}
                    />
                    {statusStyle.label}
                  </Badge>
                </td>

                {/* Actions */}
                <td className="whitespace-nowrap px-6 py-4">
                  {alert.status === 'resolved' ? (
                    <span className="text-xs text-muted-foreground">
                      No action needed
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      {alert.status === 'new' && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={isUpdating}
                          onClick={() =>
                            onStatusChange(alert.id, 'acknowledged')
                          }
                          className="h-9 rounded-full border-border bg-muted/70 px-4 text-xs font-semibold hover:bg-muted"
                        >
                          Acknowledge
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        disabled={isUpdating}
                        onClick={() => onStatusChange(alert.id, 'resolved')}
                        className="h-9 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-[0_4px_16px_rgba(28,156,240,0.3)] hover:bg-primary/90"
                      >
                        Resolve
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default AlertsTable