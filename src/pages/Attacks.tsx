import { useMemo, useState } from 'react'
import AttackDialog from '@/components/Attacks/AttackDialog'
import AttacksTable from '@/components/Attacks/AttacksTable'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import useAttacks from '@/Hooks/API_Hooks/useAttacks'
import { cn } from '@/lib/utils'
import type { AttackKind, AttacksType } from '@/mockData/attacks'

type TypeFilter = 'all' | AttackKind
type ResultFilter = 'all' | 'blocked' | 'unblocked'

const SUMMARY_CARDS: {
  kind: AttackKind
  label: string
  barColor: string
}[] = [
  { kind: 'brute_force', label: 'Brute force', barColor: 'bg-sky-500' },
  { kind: 'dos', label: 'DoS', barColor: 'bg-amber-500' },
  { kind: 'replay', label: 'Replay', barColor: 'bg-rose-500' },
]

const TYPE_FILTERS: { value: TypeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'brute_force', label: 'Brute force' },
  { value: 'dos', label: 'DoS' },
  { value: 'replay', label: 'Replay' },
]

const RESULT_FILTERS: { value: ResultFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'blocked', label: 'Blocked' },
  { value: 'unblocked', label: 'Not blocked' },
]

function Attacks() {
  const { data, isLoading, isError } = useAttacks()
  const attacks = data?.attacks ?? []
  const totals = data?.totals ?? { brute_force: 0, dos: 0, replay: 0 }

  const [selectedType, setSelectedType] = useState<TypeFilter>('all')
  const [selectedResult, setSelectedResult] = useState<ResultFilter>('all')
  const [selectedAttack, setSelectedAttack] = useState<AttacksType | null>(null)

  const totalAttacksCount = useMemo(() => {
    return totals.brute_force + totals.dos + totals.replay
  }, [totals])

  const filteredAttacks = useMemo(() => {
    return attacks.filter((attack) => {
      const matchesType =
        selectedType === 'all' || attack.kind === selectedType
      const matchesResult =
        selectedResult === 'all' ||
        (selectedResult === 'blocked' ? attack.blocked : !attack.blocked)
      return matchesType && matchesResult
    })
  }, [attacks, selectedType, selectedResult])

  const resetFilters = () => {
    setSelectedType('all')
    setSelectedResult('all')
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {SUMMARY_CARDS.map((card) => {
          const count = totals[card.kind]
          const percentage =
            totalAttacksCount > 0
              ? Math.round((count / totalAttacksCount) * 100)
              : 0

          return (
            <div
              key={card.kind}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5"
            >
              <p className="text-sm text-muted-foreground">{card.label}</p>
              <p className="text-3xl font-bold tracking-tight text-foreground">
                {isLoading ? '—' : count}
              </p>

              {/* Progress bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn('h-full rounded-full transition-all', card.barColor)}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="text-xs text-muted-foreground">
                {percentage}% of attacks
              </p>
            </div>
          )
        })}
      </div>

      {/* Filter Pill Bar */}
      <div className="flex flex-wrap items-center gap-6">
        {/* Type Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted-foreground">Type</span>
          {TYPE_FILTERS.map((item) => {
            const isActive = selectedType === item.value
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setSelectedType(item.value)}
                className={cn(
                  'h-9 rounded-full border px-4 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                )}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Result Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted-foreground">Result</span>
          {RESULT_FILTERS.map((item) => {
            const isActive = selectedResult === item.value
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setSelectedResult(item.value)}
                className={cn(
                  'h-9 rounded-full border px-4 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                )}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Table / Loading / Empty States */}
      {isLoading ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-rose-500/30 bg-card p-8 text-center text-sm text-rose-400">
          Failed to load attack logs. Please try again.
        </div>
      ) : filteredAttacks.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-12 text-center">
          <p className="text-base font-semibold">No matching attacks</p>
          <p className="text-sm text-muted-foreground">
            Try clearing your attack type or result filters to view all logs.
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
        <AttacksTable
          attacks={filteredAttacks}
          onSelectAttack={setSelectedAttack}
        />
      )}

      {/* Inspection Modal */}
      <AttackDialog
        attack={selectedAttack}
        onClose={() => setSelectedAttack(null)}
      />
    </div>
  )
}

export default Attacks