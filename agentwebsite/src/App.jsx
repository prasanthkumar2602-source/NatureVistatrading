import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect, createContext } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import OrderForm from './pages/OrderForm'
import AdminDashboard from './pages/AdminDashboard'
import Toast from './components/Toast'

export const AuthContext = createContext()
export const ToastContext = createContext()

function App() {
  const [user, setUser] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('nvt_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch(e) { localStorage.removeItem('nvt_user') }
    }
  }, [])

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('nvt_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('nvt_user')
  }

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 4000)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <ToastContext.Provider value={{ showToast }}>
        <Router>
          <div className="min-h-screen flex flex-col bg-cream">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
                <Route path="/signup" element={user ? <Navigate to="/" /> : <Signup />} />
                <Route path="/order" element={<OrderForm />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </main>
            <Footer />
          </div>
          {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </Router>
      </ToastContext.Provider>
    </AuthContext.Provider>
  )
}

export default App
