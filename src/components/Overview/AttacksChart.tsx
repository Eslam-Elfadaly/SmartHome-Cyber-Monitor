import { Link } from 'react-router'
import type { AttacksPerDayType } from '@/mockData/overview'
import { cn } from '@/lib/utils'

type AttacksChartProps = {
  data: AttacksPerDayType[],
  total: number,
}

const CHART_HEIGHT = 190; // px, the area the tallest bar can use

function AttacksChart({data, total}: AttacksChartProps) {

  const max = Math.max(...data.map((day)=> day.count), 1);

  return (
    <section className='p-6 rounded-3xl bg-card border border-border flex flex-col'>

      <div className='flex items-start justify-between pb-4 border-b border-border'>
        <div>
          <h2 className='text-lg font-bold'>Attacks blocked</h2>
          <p className='text-sm text-foreground/60'>Last 7 days · {total} total</p>
        </div>
        <Link to='/attacks' className='text-sm font-semibold text-primary hover:underline'>View attacks</Link>
      </div>

      <div className='flex-1 flex items-end justify-between gap-2 sm:gap-4 pt-8 min-h-64'>
        {data.map((day, index)=>{
          const isToday = index === data.length - 1;
          return (
            <div key={day.day} className='flex-1 flex flex-col items-center gap-2'>
              <span className={cn('text-[13px] text-foreground/60', isToday && 'font-bold text-foreground')}>{day.count}</span>
              <div
                className={cn(
                  'w-full max-w-16 rounded-t-xl rounded-b-sm bg-gradient-to-b',
                  isToday ? 'from-sky-300 to-primary' : 'from-primary/45 to-primary/20'
                )}
                style={{ height: Math.max(8, (day.count / max) * CHART_HEIGHT) }}
              />
              <span className={cn('text-sm text-foreground/60', isToday && 'font-bold text-foreground')}>{day.day}</span>
            </div>
          )
        })}
      </div>

    </section>
  )
}

export default AttacksChart
