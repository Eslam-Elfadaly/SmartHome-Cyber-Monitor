import { useLocation } from 'react-router'
import { navItems } from '@/components/navItems'

const getGreeting = ()=>{
  const hour = new Date().getHours();
  if(hour < 12) return 'Good morning';
  if(hour < 18) return 'Good afternoon';
  return 'Good evening';
}

// Overview: date + greeting (large). Other pages: title (22px) + subtitle under it
function PageTitle() {

  const location = useLocation();
  const item = navItems.find((navItem)=> location.pathname.startsWith(navItem.to));

  if(item?.to === '/overview'){
    const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    return (
      <div>
        <p className='text-[13px] text-foreground/60'>{today}</p>
        <h1 className='text-2xl md:text-[30px] font-extrabold leading-tight'>{getGreeting()}</h1>
      </div>
    )
  }

  return (
    <div>
      <h1 className='text-xl md:text-[22px] font-bold leading-tight'>{item?.label}</h1>
      <p className='text-[13px] text-foreground/60'>{item?.subtitle}</p>
    </div>
  )
}

export default PageTitle
