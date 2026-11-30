import { useMemo, useState } from 'react'
import AlertsTable from '@/components/Alerts/AlertsTable'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import useAlerts , { useUpdateAlertStatus } from '@/Hooks/API_Hooks/useAlerts'
import { cn } from '@/lib/utils'
import type { AlertSeverity, AlertStatus } from '@/mockData/alerts'

type SeverityFilter = 'all' | AlertSeverity
type StatusFilter = 'all' | AlertStatus

const SEVERITY_FILTERS: { value: SeverityFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'acknowledged', label: 'Acknowledged' },
  { value: 'resolved', label: 'Resolved' },
]

function Alerts() {
  const { data: alerts = [], isLoading, isError } = useAlerts()
  const { mutate: updateStatus } = useUpdateAlertStatus()

  const [selectedSeverity, setSelectedSeverity] = useState<SeverityFilter>('all')
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('all')
  const [mutatingId, setMutatingId] = useState<string | null>(null)

  const { severityCounts, statusCounts } = useMemo(() => {
    const sev: Record<SeverityFilter, number> = {
      all: alerts.length,
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
    }
    const stat: Record<StatusFilter, number> = {
      all: alerts.length,
      new: 0,
      acknowledged: 0,
      resolved: 0,
    }

    for (const alert of alerts) {
      sev[alert.severity] += 1
      stat[alert.status] += 1
    }

    return { severityCounts: sev, statusCounts: stat }
  }, [alerts])

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      const matchesSeverity =
        selectedSeverity === 'all' || alert.severity === selectedSeverity
      const matchesStatus =
        selectedStatus === 'all' || alert.status === selectedStatus
      return matchesSeverity && matchesStatus
    })
  }, [alerts, selectedSeverity, selectedStatus])

  const handleStatusChange = (id: string, status: AlertStatus) => {
    setMutatingId(id)
    updateStatus(
      { id, status },
      {
        onSettled: () => setMutatingId(null),
      }
    )
  }

  const resetFilters = () => {
    setSelectedSeverity('all')
    setSelectedStatus('all')
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Filter Pill Bar */}
      <div className="flex flex-wrap items-center gap-6">
        {/* Severity Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted-foreground">Severity</span>
          {SEVERITY_FILTERS.map((item) => {
            const isActive = selectedSeverity === item.value
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setSelectedSeverity(item.value)}
                className={cn(
                  'h-9 rounded-full border px-4 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                )}
              >
                {item.label} · {severityCounts[item.value]}
              </button>
            )
          })}
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted-foreground">Status</span>
          {STATUS_FILTERS.map((item) => {
            const isActive = selectedStatus === item.value
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setSelectedStatus(item.value)}
                className={cn(
                  'h-9 rounded-full border px-4 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                )}
              >
                {item.value === 'all'
                  ? item.label
                  : `${item.label} · ${statusCounts[item.value]}`}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content Area */}
      {isLoading ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-rose-500/30 bg-card p-8 text-center text-sm text-rose-400">
          Failed to load security alerts. Please try again.
        </div>
      ) : filteredAlerts.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-12 text-center">
          <p className="text-base font-semibold">No matching alerts</p>
          <p className="text-sm text-muted-foreground">
            Try clearing your severity or status filters to see all alerts.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={resetFilters}
            className="mt-1 rounded-full"
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <AlertsTable
          alerts={filteredAlerts}
          mutatingId={mutatingId}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  )
}

export default Alerts