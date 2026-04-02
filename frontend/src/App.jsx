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
    <div ref={containerRef} className="w-full" style={{ minHeight: '100vh' }}>
      {error && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(249, 115, 22, 0.1))',
          borderBottom: '1px solid rgba(239, 68, 68, 0.4)',
          backdropFilter: 'blur(10px)',
          padding: '0',
          animation: 'slideInDown 0.3s ease-out'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#ef4444',
                borderRadius: '50%',
                animation: 'pulse 2s ease-in-out infinite'
              }}></div>
              <p style={{ color: '#fca5a5', margin: 0 }}>{error}</p>
            </div>
            <button
              onClick={() => setError('')}
              style={{
                background: 'none',
                border: 'none',
                color: '#fca5a5',
                cursor: 'pointer',
                fontSize: '18px',
                padding: '0',
                transition: 'color 200ms'
              }}
              onMouseOver={(e) => e.target.style.color = '#f87171'}
              onMouseOut={(e) => e.target.style.color = '#fca5a5'}
            >
              ✕
            </button>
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
