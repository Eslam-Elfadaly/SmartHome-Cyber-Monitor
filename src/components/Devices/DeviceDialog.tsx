import {
  ArrowUpCircle,
  Loader2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import {
  type DeviceKind,
  type DeviceStatus,
  type DevicesType,
  type RiskLevel,
} from '@/mockData/devices'
import { timeAgo } from '@/lib/timeAgo'

type DeviceDialogProps = {
  device: DevicesType | null
  open: boolean
  isMutating: boolean
  onClose: () => void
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
    label: 'Secure',
    badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    dotClass: 'bg-emerald-500',
  },
  At_risk: {
    label: 'At risk',
    badgeClass: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    dotClass: 'bg-amber-500',
  },
  offline: {
    label: 'Offline',
    badgeClass: 'bg-muted text-muted-foreground',
    dotClass: 'bg-muted-foreground',
  },
  isolated: {
    label: 'isolated',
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
    className: 'text-orange-600 dark:text-orange-400',
  },
  critical: {
    label: 'Critical',
    className: 'text-rose-600 dark:text-rose-400',
  },
}

function DeviceDialog({
  device,
  open,
  isMutating,
  onClose,
  onIsolate,
  onUnisolate,
}: DeviceDialogProps) {
  if (!device) return null

  const status = STATUS_CONFIG[device.status]
  const risk = RISK_CONFIG[device.risk]
  const isIsolated = device.status === 'isolated'
  const isOffline = device.status === 'offline'
  const hasFirmwareUpdate =
    Boolean(device.latestFirmware) &&
    device.latestFirmware !== device.firmware

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="sm:max-w-lg rounded-2xl">
        <DialogHeader className="text-left">
          <div className="flex flex-wrap items-center gap-2.5 pr-6">
            <DialogTitle className="text-lg font-semibold">
              {device.name}
            </DialogTitle>
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
                status.badgeClass
              )}
            >
              <span className={cn('size-1.5 rounded-full', status.dotClass)} />
              {status.label}
            </span>
          </div>

          <DialogDescription>
            {KIND_LABELS[device.kind] ?? device.kind} · Added{' '}
            {timeAgo(device.addedAt)}
          </DialogDescription>
        </DialogHeader>

        {/* Technical Specs Grid */}
        <div className="grid grid-cols-2 gap-3 rounded-xl border bg-muted/30 p-3.5 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">IP address</p>
            <p className="mt-0.5 font-mono font-medium">{device.ip}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground">MAC address</p>
            <p className="mt-0.5 font-mono font-medium">{device.mac}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground">Risk level</p>
            <p className={cn('mt-0.5 font-medium', risk.className)}>
              {risk.label}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground">Last seen</p>
            <p className="mt-0.5 font-medium">{timeAgo(device.lastSeen)}</p>
          </div>

          <div className="col-span-2 border-t pt-2.5">
            <p className="text-xs text-muted-foreground">Firmware</p>
            <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono font-medium">{device.firmware}</span>
              {hasFirmwareUpdate && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                  <ArrowUpCircle className="size-3.5" />
                  Update available: {device.latestFirmware}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Recent activity
          </h4>

          {(device.activity?.length ?? 0) === 0 ? (
            <p className="rounded-xl border border-dashed py-4 text-center text-xs text-muted-foreground">
              No recent activity recorded.
            </p>
          ) : (
            <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
              {device.activity.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card px-3 py-2 text-xs"
                >
                  <span className="text-foreground">{item.message}</span>
                  <span className="shrink-0 text-muted-foreground">
                    {timeAgo(item.time)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <DialogFooter className="flex-row items-center justify-between gap-2 sm:justify-between">
          {isIsolated ? (
            <Button
              type="button"
              variant="default"
              disabled={isMutating}
              onClick={() => onUnisolate(device.id)}
              className="rounded-xl cursor-pointer bg-sky-600 text-white hover:bg-sky-700"
            >
              {isMutating ? (
                <Loader2 className="mr-1.5 size-4 animate-spin" />
              ) : (
                <ShieldCheck className="mr-1.5 size-4" />
              )}
              Unisolate
            </Button>
          ) : (
            <Button
              type="button"
              variant="destructive"
              disabled={isMutating || isOffline}
              onClick={() => onIsolate(device.id)}
              className="rounded-xl cursor-pointer"
            >
              {isMutating ? (
                <Loader2 className="mr-1.5 size-4 animate-spin" />
              ) : (
                <ShieldAlert className="mr-1.5 size-4" />
              )}
              Isolate
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="rounded-xl cursor-pointer"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DeviceDialog