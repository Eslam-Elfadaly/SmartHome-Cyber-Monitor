import { Link } from 'react-router'
import { Sparkles } from 'lucide-react'
import type { InsightsType } from '@/mockData/insights'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function TopInsight({insight}: {insight: InsightsType | null}) {

  return (
    <section className='p-6 rounded-3xl border border-primary/30 bg-card bg-[radial-gradient(420px_260px_at_0%_0%,rgba(28,156,240,0.16),transparent_70%)] flex flex-col'>

      <div className='flex items-center gap-3'>
        <div className='size-10 rounded-xl bg-accent text-primary flex items-center justify-center'>
          <Sparkles className='size-5'/>
        </div>
        <p className='font-semibold text-primary'>Top AI insight</p>
      </div>

      {insight ? (
        <>
          <h2 className='mt-6 text-[22px] font-bold leading-snug'>{insight.title}</h2>
          <p className='mt-4 text-foreground/70 leading-relaxed'>{insight.description}</p>

          <div className='mt-6 flex items-center gap-3 text-sm text-foreground/70'>
            Confidence
            <div className='flex-1 h-2 rounded-full bg-muted overflow-hidden'>
              <div className='h-full rounded-full bg-primary' style={{ width: `${insight.confidence}%` }}/>
            </div>
            <span className='font-bold text-foreground'>{insight.confidence}%</span>
          </div>
        </>
      ) : (
        <p className='mt-6 text-foreground/60'>No new insights. Everything has been applied.</p>
      )}

      <Link
        to='/ai-insights'
        className={cn(buttonVariants(), 'mt-auto h-12 w-full rounded-full font-semibold shadow-[0_8px_24px_rgba(28,156,240,0.35)]', insight && 'mt-8')}
      >
        View insight
      </Link>

    </section>
  )
}

export default TopInsight
