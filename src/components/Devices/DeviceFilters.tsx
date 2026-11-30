import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import type { DeviceKind, DeviceStatus } from '@/mockData/devices'

type DeviceFiltersProps = {
  searchQuery: string
  onSearchChange: (value: string) => void
  selectedKind: DeviceKind | 'All types'
  onKindChange: (value: DeviceKind | 'All types') => void
  availableKinds: DeviceKind[]
  selectedStatus: DeviceStatus | 'all'
  onStatusChange: (status: DeviceStatus | 'all') => void
  statusCounts: Record<DeviceStatus | 'all', number>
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

const STATUS_PILLS: Array<{
  value: DeviceStatus | 'all'
  label: string
}> = [
  { value: 'all', label: 'All' },
  { value: 'Secure', label: 'Secure' },
  { value: 'At_risk', label: 'At risk' },
  { value: 'offline', label: 'Offline' },
  { value: 'isolated', label: 'isolated' },
]

function DeviceFilters({
  searchQuery,
  onSearchChange,
  selectedKind,
  onKindChange,
  availableKinds,
  selectedStatus,
  onStatusChange,
  statusCounts,
}: DeviceFiltersProps) {
  const [localSearch, setLocalSearch] = useState(searchQuery)

  // Keep local input synced if searchQuery is reset from parent
  useEffect(() => {
    setLocalSearch(searchQuery)
  }, [searchQuery])

  // Debounce search updates by 400ms
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== searchQuery) {
        onSearchChange(localSearch)
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [localSearch, searchQuery, onSearchChange])


  const handleClearSearch = () => {
    setLocalSearch('')
    onSearchChange('')
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Row 1: Search Input + Type Dropdown */}
      <div className="flex flex-col md:gap-3 gap-1 sm:flex-row">
        <div className="relative flex-1 mb-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search by name or IP..."
            className="rounded-xl py-5 pl-9 pr-9"
          />
          {localSearch && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <Select
          value={selectedKind}
          onValueChange={(value) => onKindChange(value as DeviceKind | 'All types')}
        >
          <SelectTrigger className="w-full py-5 font-bold rounded-xl sm:w-48">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent className='p-2'>
            <SelectItem className='p-2' value="All types">All types</SelectItem>
            {availableKinds.map((kind) => (
              <SelectItem key={kind} value={kind}>
                {KIND_LABELS[kind] ?? kind}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Row 2: Status Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_PILLS.map((pill) => {
          const isActive = selectedStatus === pill.value
          const count = statusCounts[pill.value] ?? 0

          return (
            <button
              key={pill.value}
              type="button"
              onClick={() => onStatusChange(pill.value)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[14px] font-medium transition-all cursor-pointer',
                isActive
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
              )}
            >
              <span>{pill.label}</span>
              <span className="opacity-75">· {count}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DeviceFilters