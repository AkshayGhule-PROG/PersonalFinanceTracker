import React, { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'

const API_BASE = '/api'

export default function App() {
  const [authState, setAuthState] = useState('login')
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })
  const [error, setError] = useState('')
  const containerRef = useRef(null)

  useEffect(() => {
    if (token) {
      setAuthState('dashboard')
    }
  }, [token])

  // Animate container on mount/change
  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      )
    }
  }, [authState])

  const handleSignup = async (email, password) => {
    try {
      setError('')
      const response = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      setAuthState('login')
      gsap.to(containerRef.current, { y: 0, opacity: 1, duration: 0.3 })
    } catch (err) {
      setError(err.message || 'Signup failed')
    }
  }

  const handleLogin = async (email, password) => {
    try {
      setError('')
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      
      const { token, user } = data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      setToken(token)
      setUser(user)
      setAuthState('dashboard')
    } catch (err) {
      setError(err.message || 'Login failed')
    }
  }

  const handleLogout = () => {
    gsap.to(containerRef.current, { opacity: 0, y: -20, duration: 0.3, onComplete: () => {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setToken(null)
      setUser(null)
      setAuthState('login')
      setError('')
    }})
  }

  return (
    <div ref={containerRef} className="w-full min-h-screen">
      {error && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-red-500/10 border-b border-red-500/20 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <p className="text-red-400">{error}</p>
            </div>
            <button onClick={() => setError('')} className="text-red-400 hover:text-red-300">✕</button>
          </div>
        </div>
      )}
      
      {authState === 'dashboard' && token ? (
        <Dashboard token={token} user={user} onLogout={handleLogout} />
      ) : authState === 'login' ? (
        <Login onLogin={handleLogin} onToggle={() => setAuthState('signup')} />
      ) : (
        <Signup onSignup={handleSignup} onToggle={() => setAuthState('login')} />
      )}
    </div>
  )
}
