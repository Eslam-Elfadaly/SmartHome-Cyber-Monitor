import { Link } from 'react-router'

function NotFound() {

  return (
    <div className='h-dvh w-dvw bg-background text-foreground flex flex-col items-center justify-center gap-3'>
      <h1 className='text-4xl font-bold'>404</h1>
      <p className='text-muted-foreground'>This page does not exist.</p>
      <Link to='/overview' className='text-primary'>Back to overview</Link>
    </div>
  )
}

export default NotFound
