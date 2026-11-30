import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type StatCardProps = {
  icon: LucideIcon,
  iconClassName: string,     // tinted square behind the icon
  value: number,
  label: string,
  note: string,
  noteClassName?: string,
}

function StatCard({icon: Icon, iconClassName, value, label, note, noteClassName}: StatCardProps) {

  return (
    <div className='p-5 rounded-3xl bg-card border border-border flex flex-col'>
      <div className={cn('size-10 rounded-xl flex items-center justify-center', iconClassName)}>
        <Icon className='size-5'/>
      </div>
      <p className='mt-6 text-[32px] font-extrabold leading-none'>{value}</p>
      <p className='mt-1.5 text-foreground/70'>{label}</p>
      <p className={cn('mt-3 text-[13px] text-foreground/60', noteClassName)}>{note}</p>
    </div>
  )
}

export default StatCard
