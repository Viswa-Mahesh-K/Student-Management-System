import { useEffect, useState } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Counter from './components/Counter'
import Login from './pages/Login'
import Settings from './components/Setting'
import Students from './components/Students'
import Register from './pages/Register'
import UserInput from './components/UserInput'
import { getProfile, logoutStudent } from './services/StudentApi'

function ProtectedRoutes({ user, isLoading }) {
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center" role="status">
        <LoaderCircle className="h-6 w-6 animate-spin text-teal-700" />
        <span className="sr-only">Checking your session</span>
      </div>
    )
  }

  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />
}

function App() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    let isMounted = true

    getProfile()
      .then(({ student }) => {
        if (isMounted) setUser(student)
      })
      .catch(() => {
        if (isMounted) setUser(null)
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleLogout = async () => {
    setIsLoggingOut(true)
    setLogoutError('')

    try {
      await logoutStudent()
      setUser(null)
      navigate('/login', { replace: true })
    } catch (error) {
      setLogoutError(error.response?.data?.message || 'Unable to log out. Please try again.')
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar user={user} />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col lg:flex-row">
        {user && <Sidebar onLogout={handleLogout} isLoggingOut={isLoggingOut} />}

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          {logoutError && (
            <p role="alert" className="mx-auto mb-5 max-w-3xl rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {logoutError}
            </p>
          )}

          <Routes>
            <Route path="/" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
            <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login onAuthenticated={setUser} />} />
            <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />

            <Route element={<ProtectedRoutes user={user} isLoading={isLoading} />}>
              <Route path="/dashboard" element={<DashBoard user={user} />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/counter" element={<Counter />} />
              <Route path="/students" element={<Students user={user} />} />
              <Route path="/ai" element={<UserInput />} />
            </Route>

            <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
          </Routes>
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App
