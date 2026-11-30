import { Eye, Loader2, ShieldAlert, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { timeAgo } from '@/lib/timeAgo'
import type {
  DeviceKind,
  DeviceStatus,
  DevicesType,
  RiskLevel,
} from '@/mockData/devices'

type DeviceCardProps = {
  device: DevicesType
  isSelected: boolean
  isMutating: boolean
  onSelect: (id: string) => void
  onIsolate: (id: string) => void
  onUnisolate: (id: string) => void
}

const KIND_LABELS: Record<DeviceKind, string> = {
  router: 'Router',
  camera: 'Camera',
  smart_tv: 'Smart TV',
  smart_plug: 'Smart plug',
  thermostat: 'Thermostat',
  door_lock: 'Door lock',
  garage_door: 'Opener',
  speaker: 'Speaker',
  hub: 'Hub',
  access_panel: 'Access panel',
  wifi_ap: 'Wi-Fi AP',
  smart_meter: 'Smart meter',
  unknown: 'Unknown',
}

const STATUS_CONFIG: Record<
  DeviceStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  Secure: {
    label: 'Secure', // matches "Secure · 9" pill
    badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    dotClass: 'bg-emerald-500',
  },
  At_risk: {
    label: 'At risk', // matches "At risk · 2" pill
    badgeClass: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    dotClass: 'bg-amber-500',
  },
  offline: {
    label: 'Offline', // matches "Offline · 2" pill
    badgeClass: 'bg-muted text-muted-foreground',
    dotClass: 'bg-muted-foreground',
  },
  isolated: {
    label: 'isolated', // matches "isolated · 1" pill
    badgeClass: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    dotClass: 'bg-rose-500',
  },
}

const RISK_CONFIG: Record<RiskLevel, { label: string; className: string }> = {
  low: {
    label: 'Low',
    className: 'text-emerald-600 dark:text-emerald-400',
  },
  medium: {
    label: 'Medium',
    className: 'text-amber-600 dark:text-amber-400',
  },
  high: {
    label: 'High',
    className: 'text-rose-600 dark:text-rose-400',
  },
  critical: {
    label: 'Critical',
    className: 'font-semibold text-rose-600 dark:text-rose-400',
  },
}

function DeviceCard({
  device,
  isSelected,
  isMutating,
  onSelect,
  onIsolate,
  onUnisolate,
}: DeviceCardProps) {
  const status = STATUS_CONFIG[device.status]
  const risk = RISK_CONFIG[device.risk]
  const isIsolated = device.status === 'isolated'
  const isOffline = device.status === 'offline'

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(device.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(device.id)
        }
      }}
      className={cn(
        'group flex flex-col font-bold justify-between gap-4 rounded-3xl border bg-card p-5 text-left transition-all cursor-pointer hover:border-primary/50',
        isSelected
          ? 'border-primary ring-1 ring-primary/30'
          : 'border-border'
      )}
    >
      {/* Row 1: Name, Kind & Status Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-card-foreground">
            {device.name}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {KIND_LABELS[device.kind]}
          </p>
        </div>

        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
            status.badgeClass
          )}
        >
          <span className={cn('size-1.5 rounded-full', status.dotClass)} />
          {status.label}
        </span>
      </div>

      {/* Row 2: IP, Risk & Last Seen */}
      <div className="grid grid-cols-3 gap-2 border-y border-border/60 py-3 text-xs">
        <div>
          <p className="text-muted-foreground">IP</p>
          <p className="mt-0.5 font-mono font-medium text-card-foreground">
            {device.ip}
          </p>
        </div>

        <div>
          <p className="text-muted-foreground">Risk</p>
          <p className={cn('mt-0.5 font-medium', risk.className)}>
            {risk.label}
          </p>
        </div>

        <div>
          <p className="text-muted-foreground">Last seen</p>
          <p className="mt-0.5 font-medium text-card-foreground">
            {timeAgo(device.lastSeen)}
          </p>
        </div>
      </div>

      {/* Row 3: Action Buttons */}
      <div className="flex items-center gap-2">
        {isIsolated ? (
          <Button
            type="button"
            size="sm"
            disabled={isMutating}
            onClick={(e) => {
              e.stopPropagation()
              onUnisolate(device.id)
            }}
            className="flex-1 text-[14px] p-4 font-semibold rounded-xl cursor-pointer"
          >
            {isMutating ? (
              <Loader2 className="mr-1.5 size-3.5 animate-spin" />
            ) : (
              <ShieldCheck className="mr-1.5 size-3.5" />
            )}
            Unisolate
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isMutating || isOffline}
            onClick={(e) => {
              e.stopPropagation()
              onIsolate(device.id)
            }}
            className="flex-1 font-semibold p-4 text-[14px] cursor-pointer rounded-xl hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive"
          >
            {isMutating ? (
              <Loader2 className="mr-1.5 size-3.5 animate-spin" />
            ) : (
              <ShieldAlert className="mr-1.5 size-3.5" />
            )}
            Isolate
          </Button>
        )}

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={(e) => {
            e.stopPropagation()
            onSelect(device.id)
          }}
          className="rounded-xl p-4 text-[14px] px-3 cursor-pointer font-semibold hover:bg-foreground/80"
        >
          <Eye className="mr-1.5 size-3.5" />
          View details
        </Button>
      </div>
    </div>
  )
}

export default DeviceCard