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
      className="btn-secondary flex items-center gap-2 group hover:shadow-lg transition-all duration-300"
    >
      📥 Export CSV
      <span className="group-hover:translate-x-1 transition-transform">→</span>
    </button>
  )
}
