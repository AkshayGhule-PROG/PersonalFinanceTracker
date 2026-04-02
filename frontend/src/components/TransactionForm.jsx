import React, { useState } from 'react'

const EXPENSE_CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Utilities', 'Healthcare', 'Shopping', 'Other']
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Gift', 'Other']

export default function TransactionForm({ onSubmit, loading }) {
  const [type, setType] = useState('expense')
  const [category, setCategory] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [description, setDescription] = useState('')

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!category || !amount) return

    onSubmit({
      type,
      category,
      amount: parseFloat(amount),
      date,
      description
    })

    setCategory('')
    setAmount('')
    setDescription('')
    setDate(new Date().toISOString().split('T')[0])
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'rgba(203, 213, 225, 1)', marginBottom: '8px' }}>Type</label>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value)
              setCategory('')
            }}
            className="form-input"
            disabled={loading}
            style={{ width: '100%' }}
          >
            <option value="expense">💸 Expense</option>
            <option value="income">💰 Income</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'rgba(203, 213, 225, 1)', marginBottom: '8px' }}>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-input"
            required
            disabled={loading}
            style={{ width: '100%' }}
          >
            <option value="">Select...</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'rgba(203, 213, 225, 1)', marginBottom: '8px' }}>Amount ($)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            disabled={loading}
            placeholder="0.00"
            className="form-input"
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'rgba(203, 213, 225, 1)', marginBottom: '8px' }}>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            disabled={loading}
            className="form-input"
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'rgba(203, 213, 225, 1)', marginBottom: '8px' }}>Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={loading}
          placeholder="Add notes..."
          className="form-input"
          style={{ width: '100%' }}
        />
      </div>

      <button 
        type="submit"
        className="auth-button"
        disabled={loading || !category || !amount}
        style={{
          marginTop: '12px',
          opacity: (loading || !category || !amount) ? 0.7 : 1,
          cursor: (loading || !category || !amount) ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? (
          <>
            <div className="spinner" style={{ width: '14px', height: '14px' }}></div>
            Adding...
          </>
        ) : (
          <>
            Add Transaction
            <span style={{ marginLeft: '4px' }}>→</span>
          </>
        )}
      </button>
    </form>
  )
}
