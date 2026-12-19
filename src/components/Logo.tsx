import { ShieldCheck } from 'lucide-react'

// just the round shield icon (used alone on mobile)
export function LogoMark() {

  return (
    <div className='size-10.5 shrink-0 rounded-full bg-accent text-primary flex items-center justify-center ring-1 ring-primary/30 shadow-[0_0_20px_rgba(28,156,240,0.35)]'>
      <ShieldCheck className='size-5.5'/>
    </div>
  )
}

function Logo() {

  return (
    <div className='flex items-center gap-3 px-2'>
      <LogoMark/>
      <div>
        <p className='text-[17px] font-extrabold leading-tight'>AICIS</p>
        {/* <p className='text-xs text-sidebar-foreground/60'>Smart-home monitor</p> */}
      </div>
    </div>
  )
}

export default Logo
