import { Navigate, Route, Routes } from 'react-router'
import ProtectedRoute from '@/routes/ProtectedRoute'
import MainLayout from '@/layouts/MainLayout'
import Login from '@/pages/Login'
import Overview from '@/pages/Overview'
import Devices from '@/pages/Devices'
import Alerts from '@/pages/Alerts'
import Attacks from '@/pages/Attacks'
import AIInsights from '@/pages/AIInsights'
import NotFound from '@/pages/NotFound'

function App() {

  return (
    <Routes>

      {/* public */}
      <Route path='/login' element={<Login/>}/>

      {/* protected: needs a token */}
      <Route element={<ProtectedRoute/>}>
        <Route element={<MainLayout/>}>
          <Route path='/' element={<Navigate to='/overview' replace/>}/>
          <Route path='/overview' element={<Overview/>}/>
          <Route path='/devices' element={<Devices/>}/>
          <Route path='/alerts' element={<Alerts/>}/>
          <Route path='/attacks' element={<Attacks/>}/>
          <Route path='/ai-insights' element={<AIInsights/>}/>
        </Route>
      </Route>

      <Route path='*' element={<NotFound/>}/>

    </Routes>
  )
}

export default App
