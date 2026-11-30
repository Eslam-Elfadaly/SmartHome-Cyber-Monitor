import { Outlet, useLocation } from 'react-router'
import SideBar from '@/components/SideBar'
import NavBar from '@/components/NavBar'
import PageTitle from '@/components/PageTitle'
import MobileBottomNav from '@/components/MobileBottomNav'
import { cn } from '@/lib/utils'

function MainLayout() {

  const isOverview = useLocation().pathname.startsWith('/overview');

  return (
    <div className='h-dvh w-dvw bg-background text-foreground flex max-md:flex-col'>

      {/* desktop sidebar (full height) */}
      <SideBar/>

      <div className='flex-1 min-w-0 min-h-0 flex flex-col'>

        <NavBar/>

        {/* mobile page title */}
        <div className='md:hidden px-4 pt-2 pb-3'>
          <PageTitle/>
        </div>

        {/* every page renders here and scrolls inside this box */}
        <main className={cn('flex-1 min-h-0 overflow-y-auto px-4 pb-4 scrollbar-thin scrollbar-thumb-sidebar', isOverview ? 'md:px-8 md:py-6' : 'md:px-8 md:py-7')}>
          <Outlet/>
        </main>

      </div>

      <MobileBottomNav/>

    </div>
  )
}

export default MainLayout
