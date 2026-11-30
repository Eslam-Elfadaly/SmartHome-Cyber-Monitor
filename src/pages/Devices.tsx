import { useMemo, useState } from 'react'
import { AlertCircle, RefreshCw, SearchX } from 'lucide-react'
import DeviceCard from '@/components/Devices/DeviceCard'
import DeviceDialog from '@/components/Devices/DeviceDialog'
import DeviceFilters from '@/components/Devices/DeviceFilters'
import { Button } from '@/components/ui/button'
import {
  useDevices,
  useIsolateDevice,
  useUnisolateDevice,
} from '@/Hooks/API_Hooks/useDevices'
import type { DeviceKind, DeviceStatus } from '@/mockData/devices'

function Devices() {
  const { data: devices = [], isLoading, isError, refetch } = useDevices()
  const isolateMutation = useIsolateDevice()
  const unisolateMutation = useUnisolateDevice()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedKind, setSelectedKind] = useState<DeviceKind | 'All types'>('All types')
  const [selectedStatus, setSelectedStatus] = useState<DeviceStatus | 'all'>(
    'all'
  )
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null)
  const [mutatingId, setMutatingId] = useState<string | null>(null)

  const handleIsolate = (id: string) => {
    setMutatingId(id)
    isolateMutation.mutate(id, {
      onSettled: () => setMutatingId(null),
    })
  }

  const handleUnisolate = (id: string) => {
    setMutatingId(id)
    unisolateMutation.mutate(id, {
      onSettled: () => setMutatingId(null),
    })
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedKind('All types')
    setSelectedStatus('all')
  }

  // Deduplicated device kinds present in the network
  const availableKinds = useMemo(
    () => Array.from(new Set(devices.map((device) => device.kind))),
    [devices]
  )

  // Counts for the status filter pills
  const statusCounts = useMemo(() => {
    const counts: Record<DeviceStatus | 'all', number> = {
      all: devices.length,
      Secure: 0,
      At_risk: 0,
      offline: 0,
      isolated: 0,
    }

    for (const device of devices) {
      counts[device.status] += 1
    }

    return counts
  }, [devices])

  // Filtered device list based on status, kind, and debounced search
  const filteredDevices = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return devices.filter((device) => {
      const matchesStatus = selectedStatus === 'all' || device.status === selectedStatus
      const matchesKind = selectedKind === 'All types' || device.kind === selectedKind
      const matchesSearch = normalizedQuery === '' || device.name.toLowerCase().includes(normalizedQuery) || device.ip.toLowerCase().includes(normalizedQuery)

      return matchesStatus && matchesKind && matchesSearch
    })
  }, [devices, selectedStatus, selectedKind, searchQuery])

  // Derived from live query cache so the open dialog updates immediately on mutation
  const selectedDevice = useMemo(
    () => devices.find((device) => device.id === selectedDeviceId) ?? null,
    [devices, selectedDeviceId]
  )

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedKind !== 'All types' ||
    selectedStatus !== 'all'

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 mt-3">

      {/* Search, Type Dropdown & Status Pills */}
      <DeviceFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedKind={selectedKind}
        onKindChange={setSelectedKind}
        availableKinds={availableKinds}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        statusCounts={statusCounts}
      />

      {/* Content States */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-48 animate-pulse rounded-2xl border bg-muted/40"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed py-14 text-center">
          <AlertCircle className="size-8 text-destructive" />
          <div className="space-y-1">
            <h3 className="text-base font-medium">Failed to load devices</h3>
            <p className="text-sm text-muted-foreground">
              Something went wrong while fetching your network devices.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => refetch()}
            className="rounded-xl"
          >
            Try again
          </Button>
        </div>
      ) : filteredDevices.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed py-14 text-center">
          <SearchX className="size-8 text-muted-foreground" />
          <div className="space-y-1">
            <h3 className="text-base font-medium">No devices found</h3>
            <p className="text-sm text-muted-foreground">
              {hasActiveFilters
                ? 'No devices match your current search or filter criteria.'
                : 'No devices are currently registered on your network.'}
            </p>
          </div>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="outline"
              onClick={handleResetFilters}
              className="rounded-xl"
            >
              Reset filters
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredDevices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              isSelected = {selectedDeviceId === device.id}
              isMutating={mutatingId === device.id}
              onSelect={() => setSelectedDeviceId(device.id)}
              onIsolate={handleIsolate}
              onUnisolate={handleUnisolate}
            />
          ))}
        </div>
      )}

      {/* Device Details & Activity Modal */}
      <DeviceDialog
        device={selectedDevice}
        open={Boolean(selectedDevice)}
        isMutating={
          selectedDevice !== null && mutatingId === selectedDevice.id
        }
        onClose={() => setSelectedDeviceId(null)}
        onIsolate={handleIsolate}
        onUnisolate={handleUnisolate}
      />
    </div>
  )
}

export default Devices