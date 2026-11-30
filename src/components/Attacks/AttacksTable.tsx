import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { AttackKind, AttacksType } from '@/mockData/attacks'

type AttacksTableProps = {
  attacks: AttacksType[]
  onSelectAttack: (attack: AttacksType) => void
}

const ATTACK_KIND_LABELS: Record<AttackKind, string> = {
  brute_force: 'Brute force',
  dos: 'DoS',
  replay: 'Replay',
}

function formatAttackTime(isoDate: string): string {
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

function AttacksTable({ attacks, onSelectAttack }: AttacksTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border text-xs font-medium text-muted-foreground">
            <th className="px-6 py-4 font-medium">Attack type</th>
            <th className="px-6 py-4 font-medium">Source IP</th>
            <th className="px-6 py-4 font-medium">Target device</th>
            <th className="px-6 py-4 font-medium">Time</th>
            <th className="px-6 py-4 font-medium">Result</th>
            <th className="px-6 py-4 font-medium">Details</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {attacks.map((attack) => (
            <tr
              key={attack.id}
              className="transition-colors hover:bg-muted/30"
            >
              {/* Attack type */}
              <td className="whitespace-nowrap px-6 py-4 font-semibold text-foreground">
                {ATTACK_KIND_LABELS[attack.kind]}
              </td>

              {/* Source IP */}
              <td className="whitespace-nowrap px-6 py-4 font-mono text-xs text-muted-foreground">
                {attack.sourceIp}
              </td>

              {/* Target device */}
              <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">
                {attack.targetDeviceName}
              </td>

              {/* Time */}
              <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">
                {formatAttackTime(attack.createdAt)}
              </td>

              {/* Result */}
              <td className="whitespace-nowrap px-6 py-4">
                <Badge
                  className={cn(
                    'h-7 gap-2 rounded-full border-transparent px-3 text-xs font-semibold',
                    attack.blocked
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                  )}
                >
                  <span
                    className={cn(
                      'size-1.5 rounded-full',
                      attack.blocked ? 'bg-emerald-500' : 'bg-rose-500'
                    )}
                  />
                  {attack.blocked ? 'Blocked' : 'Not blocked'}
                </Badge>
              </td>

              {/* Details */}
              <td className="whitespace-nowrap px-6 py-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectAttack(attack)}
                  className="h-9 rounded-full border-border bg-muted/70 px-4 text-xs font-semibold hover:bg-muted"
                >
                  View
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AttacksTable