import { useState, useContext, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AuthContext } from '../App'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location])

  const isHome = location.pathname === '/'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
        : isHome
          ? 'bg-transparent py-5'
          : 'bg-white/95 backdrop-blur-md shadow-lg py-3'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg transition-all duration-300 group-hover:scale-110 ${
              scrolled || !isHome ? 'bg-primary' : 'bg-white/20 backdrop-blur-sm'
            }`}>
              N
            </div>
            <div>
              <h1 className={`font-heading text-xl font-bold leading-tight transition-colors duration-300 ${
                scrolled || !isHome ? 'text-primary' : 'text-white'
              }`}>
                Nature Vista
              </h1>
              <p className={`text-[10px] uppercase tracking-[3px] font-medium transition-colors duration-300 ${
                scrolled || !isHome ? 'text-secondary' : 'text-white/70'
              }`}>
                Trading
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href={isHome ? '#products' : '/#products'} className={`text-sm font-medium transition-all duration-300 hover:opacity-100 ${
              scrolled || !isHome ? 'text-text-light hover:text-primary' : 'text-white/80 hover:text-white'
            }`}>Products</a>
            <a href={isHome ? '#inquiry' : '/#inquiry'} className={`text-sm font-medium transition-all duration-300 hover:opacity-100 ${
              scrolled || !isHome ? 'text-text-light hover:text-primary' : 'text-white/80 hover:text-white'
            }`}>Inquiry</a>
            <a href={isHome ? '#about' : '/#about'} className={`text-sm font-medium transition-all duration-300 hover:opacity-100 ${
              scrolled || !isHome ? 'text-text-light hover:text-primary' : 'text-white/80 hover:text-white'
            }`}>About</a>

            {user ? (
              <div className="flex items-center gap-4">
                <span className={`text-sm font-medium ${scrolled || !isHome ? 'text-primary' : 'text-white'}`}>
                  Hi, {user.name || user.email.split('@')[0]}
                </span>
                <button onClick={logout} className="bg-primary hover:bg-primary-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg cursor-pointer">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className={`text-sm font-medium transition-all duration-300 ${
                  scrolled || !isHome ? 'text-primary hover:text-primary-dark' : 'text-white hover:text-white/80'
                }`}>Login</Link>
                <Link to="/signup" className="bg-primary hover:bg-primary-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg btn-glow">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg transition-colors cursor-pointer ${
              scrolled || !isHome ? 'text-primary' : 'text-white'
            }`}
          >
            <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''} ${scrolled || !isHome ? 'bg-primary' : 'bg-white'}`}></span>
            <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''} ${scrolled || !isHome ? 'bg-primary' : 'bg-white'}`}></span>
            <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''} ${scrolled || !isHome ? 'bg-primary' : 'bg-white'}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-400 ${mobileOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
          <div className="bg-white rounded-2xl shadow-xl p-6 space-y-4">
            <a href={isHome ? '#products' : '/#products'} className="block text-text-light hover:text-primary font-medium transition-colors">Products</a>
            <a href={isHome ? '#inquiry' : '/#inquiry'} className="block text-text-light hover:text-primary font-medium transition-colors">Inquiry</a>
            <a href={isHome ? '#about' : '/#about'} className="block text-text-light hover:text-primary font-medium transition-colors">About</a>
            <hr className="border-cream-dark" />
            {user ? (
              <>
                <p className="text-primary font-medium">Hi, {user.name || user.email.split('@')[0]}</p>
                <button onClick={logout} className="w-full bg-primary text-white py-2.5 rounded-full font-medium cursor-pointer">Logout</button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" className="flex-1 text-center border-2 border-primary text-primary py-2.5 rounded-full font-medium">Login</Link>
                <Link to="/signup" className="flex-1 text-center bg-primary text-white py-2.5 rounded-full font-medium">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
