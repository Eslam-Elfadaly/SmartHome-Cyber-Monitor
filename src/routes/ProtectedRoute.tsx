import { Navigate, Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import type { RootState } from '@/store/MainStore'

function ProtectedRoute() {

  const token = useSelector((state: RootState) => state.authStore.token);

  if(!token) return <Navigate to='/login' replace/>

  return <Outlet/>
}

export default ProtectedRoute
