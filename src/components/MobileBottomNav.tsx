import { NavLink } from 'react-router'
import { navItems } from '@/components/navItems'
import { cn } from '@/lib/utils'

function MobileBottomNav() {

  return (
    <nav aria-label='Main' className='md:hidden flex shrink-0 px-2 py-1 bg-sidebar border-t border-sidebar-border'>
      {navItems.map((item)=>{
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({isActive})=> cn(
              'flex-1 flex flex-col items-center justify-center gap-1 min-h-14 text-[11px] font-semibold transition-colors',
              isActive ? 'text-primary' : 'text-sidebar-foreground/70'
            )}
          >
            <Icon className='size-5'/>
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

export default MobileBottomNav
