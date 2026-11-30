import { Check } from 'lucide-react'
import { LogoMark } from '@/components/Logo'
import { Badge } from '@/components/ui/badge'

const points = [
  'Live view of every connected device',
  'Instant alerts when something looks wrong',
  'AI insights with one-click fixes',
]

// left side of the login page (hidden on mobile)
function LoginHero() {

  return (
    <section className='max-lg:hidden lg:w-1/2 flex flex-col justify-between gap-10 p-12 xl:p-12 bg-sidebar bg-[radial-gradient(700px_400px_at_100%_100%,rgba(28,156,240,0.22),transparent_70%)]'>

      <div className='flex items-center gap-3'>
        <LogoMark/>
        <span className='text-[22px] font-extrabold'>HomeGuard</span>
      </div>

      <div>
        <h2 className='max-w-[540px] text-[44px] xl:text-5xl font-extrabold leading-[1.15]'>
          See every threat on your home network, before it matters.
        </h2>

        <ul className='mt-8 flex flex-col gap-5'>
          {points.map((point)=>(
            <li key={point} className='flex items-center gap-4 text-lg text-foreground/70'>
              <Check className='size-5 text-primary'/>
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className='max-w-[560px] flex items-center justify-between gap-4 p-5 rounded-[20px] bg-card border border-border shadow-lg'>
        <div>
          <p className='text-sm text-foreground/60'>Last 24 hours</p>
          <p className='text-lg font-bold'>28 attacks blocked</p>
        </div>
        <Badge className='gap-2 h-8 px-3 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[13px] font-semibold'>
          <span className='size-1.5 rounded-full bg-current'/>
          Protection active
        </Badge>
      </div>

    </section>
  )
}

export default LoginHero
