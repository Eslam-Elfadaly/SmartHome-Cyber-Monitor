import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import type { AttackKind, AttacksType } from '@/mockData/attacks'

type AttackDialogProps = {
  attack: AttacksType | null
  onClose: () => void
}

const ATTACK_KIND_LABELS: Record<AttackKind, string> = {
  brute_force: 'Brute force attack',
  dos: 'Denial of Service (DoS)',
  replay: 'Replay attack',
}

function formatFullTimestamp(isoDate: string): string {
  const date = new Date(isoDate)
  return date.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function AttackDialog({ attack, onClose }: AttackDialogProps) {
  return (
    <Dialog open={Boolean(attack)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="rounded-3xl border-border bg-card sm:max-w-lg">
        {attack && (
          <>
            <DialogHeader className="gap-3 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
                <DialogTitle className="text-xl font-bold">
                  {ATTACK_KIND_LABELS[attack.kind]}
                </DialogTitle>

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
              </div>

              <DialogDescription className="rounded-2xl border border-border bg-muted/50 p-4 text-sm leading-relaxed text-foreground/85">
                {attack.description}
              </DialogDescription>
            </DialogHeader>

            {/* Forensic Metadata Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-muted/60 p-3.5">
                <p className="text-xs text-muted-foreground">Source IP</p>
                <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                  {attack.sourceIp}
                </p>
              </div>

              <div className="rounded-2xl bg-muted/60 p-3.5">
                <p className="text-xs text-muted-foreground">Target device</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {attack.targetDeviceName}
                </p>
              </div>

              <div className="rounded-2xl bg-muted/60 p-3.5">
                <p className="text-xs text-muted-foreground">Attempts</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {attack.attempts.toLocaleString()}
                </p>
              </div>

              <div className="rounded-2xl bg-muted/60 p-3.5">
                <p className="text-xs text-muted-foreground">Detected at</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {formatFullTimestamp(attack.createdAt)}
                </p>
              </div>
            </div>

            <DialogFooter className="mt-2 flex-row justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="h-10 rounded-full px-5 font-semibold"
              >
                Close
              </Button>
              <Link
                to="/devices"
                onClick={onClose}
                className={cn(
                  buttonVariants({
                    variant: attack.blocked ? 'secondary' : 'default',
                  }),
                  'h-10 rounded-full px-5 font-semibold'
                )}
              >
                Inspect device
              </Link>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default AttackDialog