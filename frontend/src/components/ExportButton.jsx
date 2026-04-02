import React from 'react'
import Papa from 'papaparse'

export default function ExportButton({ transactions, token }) {
  const handleExport = () => {
    if (!transactions || transactions.length === 0) {
      alert('No transactions to export')
      return
    }

    const data = transactions.map(t => ({
      Date: t.date,
      Type: t.type,
      Category: t.category,
      Amount: t.amount,
      Description: t.description || ''
    }))

    const csv = Papa.unparse(data)
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <button 
      onClick={handleExport}
      style={{
        padding: '10px 16px',
        background: 'rgba(100, 116, 139, 0.3)',
        color: 'rgba(255, 255, 255, 0.85)',
        border: '1px solid rgba(100, 116, 139, 0.4)',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 300ms',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.background = 'rgba(100, 116, 139, 0.5)'
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(59, 130, 246, 0.2)'
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.background = 'rgba(100, 116, 139, 0.3)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      📥 Export CSV
      <span>→</span>
    </button>
  )
}
