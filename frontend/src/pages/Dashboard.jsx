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
    
    // Animate dashboard on load
    if (dashboardRef.current) {
      gsap.fromTo(dashboardRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
    }
  }, [filters])

  useEffect(() => {
    // Animate stat boxes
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
    <div ref={dashboardRef} className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-b border-slate-700/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-lg">💰</span>
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">FinanceFlow</h1>
                <p className="text-xs text-slate-400">Smart Money Management</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-slate-300">{user?.email}</p>
                <p className="text-xs text-slate-500">Account Active</p>
              </div>
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all duration-300 hover:scale-105"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Success/Error Message */}
      {message && (
        <div className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg backdrop-blur-md border ${message.includes('✓') ? 'bg-green-500/20 border-green-500/30 text-green-400' : 'bg-red-500/20 border-red-500/30 text-red-400'} animate-slide-up`}>
          {message}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div ref={el => statsRef.current[0] = el} className="glass-light p-6 rounded-xl card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Total Income</p>
                <p className="text-3xl font-bold text-green-400">${stats.income?.toFixed(2) || '0.00'}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center text-2xl">📥</div>
            </div>
          </div>

          <div ref={el => statsRef.current[1] = el} className="glass-light p-6 rounded-xl card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Total Expenses</p>
                <p className="text-3xl font-bold text-red-400">${stats.expenses?.toFixed(2) || '0.00'}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center text-2xl">📤</div>
            </div>
          </div>

          <div ref={el => statsRef.current[2] = el} className="glass-light p-6 rounded-xl card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Savings Rate</p>
                <p className="text-3xl font-bold text-blue-400">{stats.savingsRate}%</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-2xl">📊</div>
            </div>
          </div>

          <div ref={el => statsRef.current[3] = el} className="glass-light p-6 rounded-xl card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Net Balance</p>
                <p className="text-3xl font-bold text-purple-400">${(stats.income - stats.expenses)?.toFixed(2) || '0.00'}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-2xl">💎</div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="glass-light p-6 rounded-xl">
              <h2 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
                <span className="text-2xl">➕</span> Add Transaction
              </h2>
              <TransactionForm onSubmit={handleAddTransaction} loading={loading} />
            </div>
          </div>

          {/* Transactions & Filters */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <div className="glass-light p-6 rounded-xl">
              <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
                <span className="text-xl">🔍</span> Filter Transactions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Start Date</label>
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                    className="input-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">End Date</label>
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                    className="input-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
                  <input
                    type="text"
                    placeholder="Search..."
                    value={filters.category}
                    onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    className="input-base"
                  />
                </div>
              </div>
            </div>

            {/* Transactions List */}
            <div className="glass-light p-6 rounded-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <span className="text-xl">📋</span> Transactions ({transactions.length})
                </h3>
                <ExportButton transactions={transactions} token={token} />
              </div>
              <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        {transactions.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Charts stats={stats} />
          </div>
        )}
      </div>
    </div>
  )
}

  const handleAddTransaction = async (transaction) => {
    setLoading(true)
    try {
      await axios.post(`${API_BASE}/transactions`, transaction, { headers })
      setMessage('Transaction added successfully')
      setTimeout(() => setMessage(''), 3000)
      await fetchTransactions()
      await fetchStats()
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to add transaction')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteTransaction = async (id) => {
    if (!confirm('Delete this transaction?')) return

    try {
      await axios.delete(`${API_BASE}/transactions/${id}`, { headers })
      setMessage('Transaction deleted')
      setTimeout(() => setMessage(''), 3000)
      await fetchTransactions()
      await fetchStats()
    } catch (err) {
      setMessage('Failed to delete transaction')
    }
  }

  return (
    <div>
      <div className="navbar">
        <h1>💰 Personal Finance Tracker</h1>
        <div>
          <span style={{ marginRight: '20px' }}>Welcome, {user?.email}</span>
          <button onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div className="container">
        {message && <div className={message.includes('Failed') ? 'error' : 'success'}>{message}</div>}

        <div className="dashboard">
          <div className="card">
            <h2>Add Transaction</h2>
            <TransactionForm onSubmit={handleAddTransaction} loading={loading} />
          </div>

          <div className="card">
            <div className="stats-grid">
              <div className="stat-box income">
                <div className="stat-label">Total Income</div>
                <div className="stat-value">${stats.income?.toFixed(2) || '0.00'}</div>
              </div>
              <div className="stat-box expenses">
                <div className="stat-label">Total Expenses</div>
                <div className="stat-value">${stats.expenses?.toFixed(2) || '0.00'}</div>
              </div>
              <div className="stat-box savings">
                <div className="stat-label">Savings Rate</div>
                <div className="stat-value">{stats.savingsRate}%</div>
              </div>
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '20px', background: '#ecf0f1', borderRadius: '4px' }}>
                <strong>Net: ${(stats.income - stats.expenses)?.toFixed(2) || '0.00'}</strong>
              </div>
            </div>
            <ExportButton transactions={transactions} token={token} />
          </div>

          <div className="card">
            <h2>Filter Transactions</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>End Date</label>
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Category</label>
              <input
                type="text"
                placeholder="Leave empty for all"
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              />
            </div>
          </div>

          <div className="card">
            <h2>Transactions ({transactions.length})</h2>
            <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
          </div>
        </div>

        {transactions.length > 0 && (
          <div className="charts-container">
            <Charts stats={stats} />
          </div>
        )}
      </div>
    </div>
  )
}
