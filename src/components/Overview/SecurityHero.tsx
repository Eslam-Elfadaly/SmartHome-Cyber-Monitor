import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { OverviewType } from '@/Service/mockApi'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type SecurityHeroProps = {
  overview: OverviewType
}

const RADIUS = 76
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function getScoreTheme(score: number) {
  if (score >= 80) {
    return {
      section:
        'border-primary/30 bg-[radial-gradient(520px_300px_at_100%_0%,rgba(28,156,240,0.14),transparent_70%)]',
      ring: 'stroke-primary',
      glow: 'drop-shadow-[0_0_14px_rgba(28,156,240,0.55)]',
    }
  }
  if (score >= 60) {
    return {
      section:
        'border-amber-500/35 bg-[radial-gradient(520px_300px_at_100%_0%,rgba(245,158,11,0.16),transparent_70%)]',
      ring: 'stroke-amber-500',
      glow: 'drop-shadow-[0_0_14px_rgba(245,158,11,0.5)]',
    }
  }
  return {
    section:
      'border-rose-500/40 bg-[radial-gradient(520px_300px_at_100%_0%,rgba(244,63,94,0.18),transparent_70%)]',
    ring: 'stroke-rose-500',
    glow: 'drop-shadow-[0_0_14px_rgba(244,63,94,0.55)]',
  }
}

function SecurityHero({ overview }: SecurityHeroProps) {
  const [animatedScore, setAnimatedScore] = useState(0)

  const { security, stats } = overview
  const issues = security.issues.length
  const theme = getScoreTheme(security.score)

  const headline =
    security.score >= 80
      ? 'Your home is mostly secure'
      : security.score >= 60
        ? 'Your home needs some attention'
        : 'Your home is at risk'

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setAnimatedScore(security.score)
    })
    return () => cancelAnimationFrame(frame)
  }, [security.score])

  return (
    <section
      className={cn(
        'flex flex-col gap-6 rounded-3xl border bg-card p-6 transition-colors duration-300',
        theme.section
      )}
    >
      <div className="flex justify-between gap-6 max-md:flex-col-reverse md:items-center">
        <div className="flex flex-col items-start gap-4">
          <Badge className="h-7 gap-2 rounded-full border-transparent bg-emerald-500/15 px-3 text-[13px] font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-current" />
            Protection active
          </Badge>

          <h2 className="max-w-[420px] text-[32px] font-extrabold leading-[1.15]">
            {headline}
          </h2>

          <p className="max-w-[420px] leading-relaxed text-foreground/70">
            {issues > 0
              ? `${issues} ${issues === 1 ? 'issue needs' : 'issues need'} your attention. Fixing them can raise your score to ${security.potentialScore}.`
              : 'No open issues. Everything looks good.'}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {issues > 0 && (
              <Link
                to="/alerts"
                className={cn(
                  buttonVariants(),
                  'h-11.5 rounded-full px-6 font-semibold shadow-[0_8px_24px_rgba(28,156,240,0.35)]'
                )}
              >
                Review {issues} {issues === 1 ? 'issue' : 'issues'}
              </Link>
            )}
            <Link
              to="/devices"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-11.5 rounded-full border-border bg-muted px-6 font-semibold'
              )}
            >
              View devices
            </Link>
          </div>
        </div>

        {/* Security score ring */}
        <div className="relative size-44 shrink-0 max-md:self-center">
          <svg
            viewBox="0 0 176 176"
            className={cn('size-full -rotate-90 transition-all duration-500', theme.glow)}
            role="img"
            aria-label={`Security score ${security.score} out of 100`}
          >
            <circle
              cx="88"
              cy="88"
              r={RADIUS}
              fill="none"
              strokeWidth="12"
              className="stroke-muted"
            />
            <circle
              cx="88"
              cy="88"
              r={RADIUS}
              fill="none"
              strokeWidth="12"
              strokeLinecap="round"
              className={cn(
                'transition-[stroke-dashoffset,stroke] duration-700 ease-out',
                theme.ring
              )}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - animatedScore / 100)}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[56px] font-extrabold leading-none">
              {security.score}
            </span>
            <span className="mt-1 text-sm text-foreground/70">
              Security score
            </span>
          </div>
        </div>
      </div>

      {/* Small facts */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-muted/60 p-4">
          <p className="text-[13px] text-foreground/60">Devices protected</p>
          <p className="mt-1 text-xl font-bold">
            {stats.protectedDevices} / {stats.totalDevices}
          </p>
        </div>
        <div className="rounded-2xl bg-muted/60 p-4">
          <p className="text-[13px] text-foreground/60">Open issues</p>
          <p className="mt-1 text-xl font-bold">{issues}</p>
        </div>
        <div className="rounded-2xl bg-muted/60 p-4">
          <p className="text-[13px] text-foreground/60">Last full scan</p>
          <p className="mt-1 text-xl font-bold">
            {security.lastScanMinutesAgo} min ago
          </p>
        </div>
      </div>
    </section>
  )
}

export default SecurityHero