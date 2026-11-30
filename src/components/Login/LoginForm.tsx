import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { loginSchema } from '@/schemas/loginSchema'
import type { LoginFormType } from '@/schemas/loginSchema'
import useLogin from '@/Hooks/API_Hooks/useLogin'
import { setCredentials } from '@/store/AuthSlice'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

function LoginForm() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {mutate: login, isPending, error} = useLogin();

  const {register, handleSubmit, formState: {errors}} = useForm<LoginFormType>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (values: LoginFormType)=>{
    login(values, {
      onSuccess: (data)=>{
        dispatch(setCredentials({token: data.token, user: data.user}));
        navigate('/overview', {replace: true});
      }
    });
  }

  return (
    <div className='w-full max-w-[460px] p-8 rounded-[28px] bg-card border border-border shadow-lg'>

      <h1 className='text-[28px] font-extrabold leading-tight'>Welcome back</h1>
      <p className='mt-1 text-foreground/60'>Sign in to your dashboard.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className='mt-6 flex flex-col gap-5'>

        <div className='flex flex-col gap-2'>
          <Label htmlFor='email'>Email</Label>
          <Input
            id='email'
            type='email'
            autoComplete='email'
            placeholder='you@example.com'
            aria-invalid={!!errors.email}
            className='h-12 px-4 rounded-full bg-background border-border'
            {...register('email')}
          />
          {errors.email && <p className='text-xs text-destructive px-2'>{errors.email.message}</p>}
        </div>

        <div className='flex flex-col gap-2'>
          <div className='flex items-center justify-between'>
            <Label htmlFor='password'>Password</Label>
            <span className='text-[13px] text-foreground/60'>8+ characters</span>
          </div>
          <Input
            id='password'
            type='password'
            autoComplete='current-password'
            placeholder='Enter your password'
            aria-invalid={!!errors.password}
            className='h-12 px-4 rounded-full bg-background border-border'
            {...register('password')}
          />
          {errors.password && <p className='text-xs text-destructive px-2'>{errors.password.message}</p>}
        </div>

        {error && <p role='alert' className='text-sm text-destructive text-center'>{error.message}</p>}

        <Button
          type='submit'
          disabled={isPending}
          className='h-13 w-full rounded-full text-base font-bold shadow-[0_8px_30px_rgba(28,156,240,0.35)]'
        >
          {isPending ? 'Signing in...' : 'Sign in'}
        </Button>

      </form>

      <p className='mt-5 text-center text-[13px] leading-relaxed text-foreground/60'>
        MVP demo: any valid email and an 8+ character password signs you in.
      </p>

    </div>
  )
}

export default LoginForm
