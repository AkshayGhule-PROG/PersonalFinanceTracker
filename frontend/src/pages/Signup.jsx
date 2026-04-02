import React, { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'

export default function Signup({ onSignup, onToggle }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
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

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      await onSignup(email, password)
    } catch (err) {
      setError(err.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      {/* Background animation */}
      <div className="auth-background">
        <div className="auth-blob purple" style={{ animation: 'pulse 4s ease-in-out infinite' }}></div>
        <div className="auth-blob blue" style={{ animation: 'pulse 4s ease-in-out infinite 1s' }}></div>
      </div>

      {/* Form */}
      <div className="auth-form-wrapper" ref={formRef}>
        {/* Header */}
        <div className="auth-header" ref={titleRef}>
          <div className="auth-icon">✨</div>
          <h1 className="auth-title">FinanceFlow</h1>
          <p className="auth-subtitle">Join the Financial Revolution</p>
        </div>

        {/* Card */}
        <div className="auth-card">
          <h2>Create Account</h2>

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
              <span className="form-hint">Minimum 6 characters</span>
            </div>

            <div className="form-field">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="auth-button"
              disabled={loading}
              style={{ marginTop: '24px' }}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Creating Account...
                </>
              ) : (
                <>
                  Get Started
                  <span style={{ marginLeft: '4px' }}>→</span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">
            <hr className="divider-line" />
            <div className="divider-text">Already have an account?</div>
          </div>

          {/* Toggle button */}
          <button className="auth-toggle-button" onClick={onToggle}>
            Sign In
          </button>
        </div>

        {/* Footer */}
        <p className="auth-footer">
          Your financial data is encrypted and secure
        </p>
      </div>
    </div>
  )
}
