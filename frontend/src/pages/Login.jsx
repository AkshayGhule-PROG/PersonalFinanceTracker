import React, { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'

export default function Login({ onLogin, onToggle }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const formRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(formRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
    }
    if (titleRef.current) {
      gsap.fromTo(titleRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out' })
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await onLogin(email, password)
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      {/* Background animation */}
      <div className="auth-background">
        <div className="auth-blob blue"></div>
        <div className="auth-blob purple"></div>
      </div>

      {/* Form */}
      <div className="auth-form-wrapper" ref={formRef}>
        {/* Header */}
        <div className="auth-header" ref={titleRef}>
          <div className="auth-icon">💰</div>
          <h1 className="auth-title">FinanceFlow</h1>
          <p className="auth-subtitle">Smart Money Management Made Simple</p>
        </div>

        {/* Card */}
        <div className="auth-card">
          <h2>Welcome Back</h2>

          {error && (
            <div className="error-message">
              <div className="error-dot"></div>
              <span>{error}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-field">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <span style={{ marginLeft: '4px' }}>→</span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">
            <hr className="divider-line" />
            <div className="divider-text">New to FinanceFlow?</div>
          </div>

          {/* Toggle button */}
          <button className="auth-toggle-button" onClick={onToggle}>
            Create Account
          </button>
        </div>

        {/* Footer */}
        <p className="auth-footer">
          By signing in, you agree to our Terms of Service
        </p>
      </div>
    </div>
  )
}
