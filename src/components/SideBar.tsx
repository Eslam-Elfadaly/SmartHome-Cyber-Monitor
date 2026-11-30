import { NavLink } from 'react-router'
import { navItems } from '@/components/navItems'
import Logo from '@/components/Logo'
import useDevices from '@/Hooks/API_Hooks/useDevices'
import { cn } from '@/lib/utils'

function SideBar() {

  const {data: devices} = useDevices();

  return (
    <aside className='max-md:hidden md:w-62.5 shrink-0 h-full flex flex-col gap-7 px-4 py-6 bg-sidebar border-r border-sidebar-border'>

      <Logo/>

      <nav aria-label='Main' className='flex flex-col gap-1.5'>
        {navItems.map((item)=>{
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({isActive})=> cn(
                'flex items-center gap-3 px-3.5 min-h-11.5 rounded-[18px] text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground ring-1 ring-primary/30'
                  : 'text-sidebar-foreground/70 hover:bg-muted hover:text-sidebar-foreground'
              )}
            >
              <Icon className='size-5'/>
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      {/* status card at the bottom */}
      <div className='mt-auto p-4 rounded-[20px] border border-primary/30 bg-accent bg-[radial-gradient(220px_120px_at_100%_0%,rgba(28,156,240,0.28),transparent_70%)] flex flex-col gap-2'>
        <p className='flex items-center gap-2 text-[13px] font-bold text-emerald-600 dark:text-emerald-400'>
          <span className='size-1.5 rounded-full bg-current'/>
          Protection active
        </p>
        <p className='text-xs leading-relaxed text-sidebar-foreground/70'>
          {devices
            ? `Gateway online. Watching ${devices.length} devices in real time.`
            : 'Connecting to the gateway...'}
        </p>
      </div>

    </aside>
  )
}

export default SideBar
