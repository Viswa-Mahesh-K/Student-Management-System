import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Counter from './components/Counter'
import Login from './pages/Login'
import { Routes, Route, Navigate } from 'react-router-dom'
import Settings from './components/Setting'
import Students from './components/Students'
import Register from './pages/Register'
import UserInput from './components/UserInput'

const App = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col lg:flex-row">
        <Sidebar />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashBoard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/students" element={<Students />} />
            <Route path="/register" element={<Register />} />
            <Route path="/ai" element={<UserInput />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App