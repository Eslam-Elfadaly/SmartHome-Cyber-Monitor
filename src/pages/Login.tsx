import { useSelector } from 'react-redux'
import { Navigate } from 'react-router'
import type { RootState } from '@/store/MainStore'
import { LogoMark } from '@/components/Logo'
import LoginHero from '@/components/Login/LoginHero'
import LoginForm from '@/components/Login/LoginForm'

function Login() {

  const token = useSelector((state: RootState) => state.authStore.token);

  // already signed in
  if(token) return <Navigate to='/overview' replace/>

  return (
    <div className='min-h-dvh w-full bg-background text-foreground flex'>

      <LoginHero/>

      <main className='flex-1 flex flex-col items-center justify-center gap-6 px-4 py-10'>
        {/* mobile: logo above the card */}
        <div className='lg:hidden flex items-center gap-3'>
          <LogoMark/>
          <span className='text-xl font-extrabold'>HomeGuard</span>
        </div>
        <LoginForm/>
      </main>

    </div>
  )
}

export default Login
