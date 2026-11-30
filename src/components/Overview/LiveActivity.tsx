import type { LiveActivityType, ActivityTone } from '@/mockData/overview'
import { Badge } from '@/components/ui/badge'
import { timeAgo } from '@/lib/timeAgo'
import { cn } from '@/lib/utils'

const dotColors: Record<ActivityTone, string> = {
  success: 'bg-emerald-400',
  danger: 'bg-rose-400',
  info: 'bg-violet-400',
  warning: 'bg-amber-400',
}

function LiveActivity({activity}: {activity: LiveActivityType[]}) {

  return (
    <section className='p-6 rounded-3xl bg-card border border-border'>

      <div className='flex items-center justify-between'>
        <h2 className='text-lg font-bold'>Live activity</h2>
        <Badge className='gap-2 h-7 px-3 rounded-full border-transparent bg-accent text-primary text-[13px] font-semibold'>
          <span className='size-1.5 rounded-full bg-current animate-pulse'/>
          Live
        </Badge>
      </div>

      <ul className='mt-6 flex flex-col gap-5'>
        {activity.map((item)=>(
          <li key={item.id} className='flex gap-4'>
            <span className={cn('mt-2 size-2 shrink-0 rounded-full', dotColors[item.tone])}/>
            <div className='min-w-0'>
              <p className='font-semibold'>{item.title}</p>
              <p className='text-[13px] text-foreground/60'>{item.detail} · {timeAgo(item.createdAt)}</p>
            </div>
          </li>
        ))}
      </ul>

    </section>
  )
}

export default LiveActivity
