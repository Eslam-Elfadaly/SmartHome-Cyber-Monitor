import { Link, useLocation } from 'react-router'
import { Bell } from 'lucide-react'
import useAlerts from '@/Hooks/API_Hooks/useAlerts'
import { LogoMark } from '@/components/Logo'
import PageTitle from '@/components/PageTitle'
import LiveBadge from '@/components/LiveBadge'
import UserMenu from '@/components/UserMenu'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function NavBar() {

  const location = useLocation();
  const isOverview = location.pathname.startsWith('/overview');

  const {data: alerts} = useAlerts();
  const newAlerts = alerts?.filter((alert)=> alert.status !== 'resolved').length ?? 0;

  return (
    <header className={cn(
      'flex items-center gap-2 md:gap-3 px-4 pt-4 pb-2',
      isOverview ? 'md:px-8 md:py-5' : 'md:px-8 md:py-5 md:border-b md:border-border'
    )}>

      {/* mobile: logo */}
      <div className='md:hidden mr-auto'>
        <LogoMark/>
      </div>

      {/* desktop: page title (on mobile it is rendered under the bar by MainLayout) */}
      <div className='max-md:hidden mr-auto'>
        <PageTitle/>
      </div>

      <div className='max-lg:hidden'>
        <LiveBadge/>
      </div>

      {/* alerts bell */}
      <Link
        to='/alerts'
        aria-label={`Alerts, ${newAlerts} new`}
        className={cn(buttonVariants({variant: 'outline', size: 'icon'}), 'relative size-11.5 shrink-0 rounded-full bg-card border-border')}
      >
        <Bell className='size-5'/>
        {newAlerts > 0 && (
          <Badge className='absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-destructive text-white text-[11px] font-bold justify-center'>
            {newAlerts}
          </Badge>
        )}
      </Link>

      <UserMenu/>

    </header>
  )
}

export default NavBar
