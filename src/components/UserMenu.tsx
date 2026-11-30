import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { LogOut, Moon, Sun } from 'lucide-react'
import { logout } from '@/store/AuthSlice'
import type { RootState } from '@/store/MainStore'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

function UserMenu() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.authStore.user);

  // dark is the default (class "dark" on <html>); the choice is saved in localStorage
  const [dark, setDark] = useState<boolean>(()=> document.documentElement.classList.contains('dark'));

  const toggleTheme = ()=>{
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setDark(next);
  }

  const handleLogout = ()=>{
    dispatch(logout());
    navigate('/login');
  }

  const initials = (user?.name ?? 'U').split(' ').map((word)=> word[0]).join('').slice(0, 2).toUpperCase();

  return (
    <DropdownMenu>

      <DropdownMenuTrigger
        aria-label='User menu'
        className='h-11.5 shrink-0 flex items-center gap-2.5 pl-1.5 pr-1.5 md:pr-4 rounded-full bg-card border border-border hover:bg-muted transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring'
      >
        <Avatar className='size-8.5'>
          <AvatarFallback className='bg-primary text-slate-950 text-xs font-extrabold'>{initials}</AvatarFallback>
        </Avatar>
        <span className='max-md:hidden text-[13px] font-semibold'>{user?.name}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align='end' className='w-60 rounded-xl'>
        <div className='px-2 py-1.5'>
          <p className='text-sm font-semibold'>{user?.name}</p>
          <p className='text-xs text-muted-foreground truncate'>{user?.email}</p>
        </div>
        <DropdownMenuSeparator/>
        <DropdownMenuItem onClick={toggleTheme} className='gap-3 min-h-10'>
          {dark ? <Sun className='size-4'/> : <Moon className='size-4'/>}
          {dark ? 'Light mode' : 'Dark mode'}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleLogout} className='gap-3 min-h-10 text-destructive'>
          <LogOut className='size-4'/>
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>

    </DropdownMenu>
  )
}

export default UserMenu
