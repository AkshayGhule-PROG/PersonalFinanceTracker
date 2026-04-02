import React, { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import Charts from '../components/Charts'
import ExportButton from '../components/ExportButton'

const API_BASE = '/api'

export default function Dashboard({ token, user, onLogout }) {
  const [transactions, setTransactions] = useState([])
  const [stats, setStats] = useState({ income: 0, expenses: 0, savingsRate: 0, byCategory: [] })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [filters, setFilters] = useState({ startDate: '', endDate: '', category: '' })
  const dashboardRef = useRef(null)
  const statsRef = useRef([])

  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    fetchTransactions()
    fetchStats()
    
    if (dashboardRef.current) {
      gsap.fromTo(dashboardRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
    }
  }, [filters])

  useEffect(() => {
    statsRef.current.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el, 
          { opacity: 0, y: 20, scale: 0.9 }, 
          { opacity: 1, y: 0, scale: 1, duration: 0.5, delay: index * 0.1, ease: 'back.out' }
        )
      }
    })
  }, [stats])

  const fetchTransactions = async () => {
    try {
      const params = {}
      if (filters.startDate) params.startDate = filters.startDate
      if (filters.endDate) params.endDate = filters.endDate
      if (filters.category) params.category = filters.category

      const response = await fetch(`${API_BASE}/transactions`, { 
        headers,
        method: 'GET'
      })
      const data = await response.json()
      setTransactions(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Fetch error:', err)
    }
  }

  const fetchStats = async () => {
    try {
      const params = new URLSearchParams()
      if (filters.startDate) params.append('startDate', filters.startDate)
      if (filters.endDate) params.append('endDate', filters.endDate)

      const response = await fetch(`${API_BASE}/transactions/stats?${params}`, { headers })
      const data = await response.json()
      setStats(data)
    } catch (err) {
      console.error('Stats error:', err)
    }
  }

  const handleAddTransaction = async (transaction) => {
    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/transactions`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
      })
      if (response.ok) {
        setMessage('✓ Transaction added successfully')
        setTimeout(() => setMessage(''), 3000)
        await fetchTransactions()
        await fetchStats()
      }
    } catch (err) {
      setMessage('✗ Failed to add transaction')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteTransaction = async (id) => {
    if (!confirm('Delete this transaction?')) return

    try {
      const response = await fetch(`${API_BASE}/transactions/${id}`, {
        method: 'DELETE',
        headers
      })
      if (response.ok) {
        setMessage('✓ Transaction deleted')
        setTimeout(() => setMessage(''), 3000)
        await fetchTransactions()
        await fetchStats()
      }
    } catch (err) {
      setMessage('✗ Failed to delete transaction')
    }
  }

  return (
    <div ref={dashboardRef} style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}>
      {/* Navbar */}
      <nav style={{ background: 'linear-gradient(to right, rgba(30, 41, 59, 0.5), rgba(15, 23, 42, 0.5))', borderBottom: '1px solid rgba(71, 85, 105, 0.3)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: '100%', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                💰
              </div>
              <div>
                <h1 style={{ fontSize: '18px', fontWeight: 700, background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #a855f7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', margin: '0' }}>FinanceFlow</h1>
                <p style={{ fontSize: '12px', color: 'rgba(148, 163, 184, 1)', margin: '0' }}>Smart Money Management</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ textAlign: 'right', display: window.innerWidth > 640 ? 'block' : 'none' }}>
                <p style={{ fontSize: '14px', color: 'rgba(203, 213, 225, 1)', margin: '0' }}>{user?.email}</p>
                <p style={{ fontSize: '12px', color: 'rgba(148, 163, 184, 1)', margin: '0' }}>Account Active</p>
              </div>
              <button onClick={onLogout} style={{ padding: '8px 16px', background: 'linear-gradient(to right, #ef4444, #dc2626)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: 'pointer', transition: 'all 300ms', boxShadow: '0 10px 25px rgba(239, 68, 68, 0.3)' }} onMouseOver={(e) => { e.target.style.boxShadow = '0 15px 35px rgba(239, 68, 68, 0.5)'; e.target.style.transform = 'scale(1.05)' }} onMouseOut={(e) => { e.target.style.boxShadow = '0 10px 25px rgba(239, 68, 68, 0.3)'; e.target.style.transform = 'scale(1)' }}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Success/Error Message */}
      {message && (<div style={{ position: 'fixed', top: '80px', left: '50%', transform: 'translateX(-50%)', zIndex: 50, padding: '12px 24px', borderRadius: '8px', backdropFilter: 'blur(20px)', border: message.includes('✓') ? '1px solid rgba(34, 197, 94, 0.4)' : '1px solid rgba(239, 68, 68, 0.4)', background: message.includes('✓') ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: message.includes('✓') ? '#86efac' : '#fca5a5', fontWeight: 500, animation: 'slideInDown 0.3s ease-out' }}>{message}</div>)}

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 16px' }}>
        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          <div ref={el => statsRef.current[0] = el} className="stat-box income" style={{ padding: '24px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '13px', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 8px 0' }}>Total Income</p>
              <p style={{ fontSize: '28px', fontWeight: 700, color: '#86efac', fontFamily: 'Courier New, monospace', margin: '0' }}>${(stats.income || 0).toFixed(2)}</p>
            </div>
            <div style={{ fontSize: '32px' }}>📥</div>
          </div>

          <div ref={el => statsRef.current[1] = el} className="stat-box expenses" style={{ padding: '24px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '13px', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 8px 0' }}>Total Expenses</p>
              <p style={{ fontSize: '28px', fontWeight: 700, color: '#fca5a5', fontFamily: 'Courier New, monospace', margin: '0' }}>${(stats.expenses || 0).toFixed(2)}</p>
            </div>
            <div style={{ fontSize: '32px' }}>📤</div>
          </div>

          <div ref={el => statsRef.current[2] = el} className="stat-box savings" style={{ padding: '24px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '13px', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 8px 0' }}>Savings Rate</p>
              <p style={{ fontSize: '28px', fontWeight: 700, color: '#60a5fa', fontFamily: 'Courier New, monospace', margin:'0' }}>{stats.savingsRate || 0}%</p>
            </div>
            <div style={{ fontSize: '32px' }}>📊</div>
          </div>

          <div ref={el => statsRef.current[3] = el} className="stat-box savings" style={{ padding: '24px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '13px', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 8px 0' }}>Net Balance</p>
              <p style={{ fontSize: '28px', fontWeight: 700, color: '#60a5fa', fontFamily: 'Courier New, monospace', margin: '0' }}>${((stats.income || 0) - (stats.expenses || 0)).toFixed(2)}</p>
            </div>
            <div style={{ fontSize: '32px' }}>💎</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 1024 ? '1fr 2fr' : '1fr', gap: '24px', marginBottom: '32px' }}>
          {/* Form Section */}
          <div className="card" style={{ padding: '24px', borderRadius: '16px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'rgba(255, 255, 255, 0.95)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 0 20px 0' }}>
              <span style={{ fontSize: '24px' }}>➕</span> Add Transaction
            </h2>
            <TransactionForm onSubmit={handleAddTransaction} loading={loading} />
          </div>

          {/* Transactions & Filters */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Filters */}
            <div className="card" style={{ padding: '24px', borderRadius: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'rgba(255, 255, 255, 0.95)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 0 16px 0' }}>
                <span style={{ fontSize: '20px' }}>🔍</span> Filter Transactions
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'rgba(203, 213, 225, 1)', marginBottom: '8px' }}>Start Date</label>
                  <input type="date" value={filters.startDate} onChange={(e) => setFilters({ ...filters, startDate: e.target.value })} className="form-input" style={{ width: '100%' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'rgba(203, 213, 225, 1)', marginBottom: '8px' }}>End Date</label>
                  <input type="date" value={filters.endDate} onChange={(e) => setFilters({ ...filters, endDate: e.target.value })} className="form-input" style={{ width: '100%' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'rgba(203, 213, 225, 1)', marginBottom: '8px' }}>Category</label>
                  <input type="text" placeholder="Search..." value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} className="form-input" style={{ width: '100%' }} />
                </div>
              </div>
            </div>

            {/* Transactions List */}
            <div className="card" style={{ padding: '24px', borderRadius: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'rgba(255, 255, 255, 0.95)', display: 'flex', alignItems: 'center', gap: '8px', margin: '0' }}>
                  <span style={{ fontSize: '20px' }}>📋</span> Transactions ({transactions.length})
                </h3>
                <ExportButton transactions={transactions} token={token} />
              </div>
              <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        {transactions.length > 0 && (<div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr', gap: '24px' }}>
          <Charts stats={stats} />
        </div>)}
      </div>
    </div>
  )
}
