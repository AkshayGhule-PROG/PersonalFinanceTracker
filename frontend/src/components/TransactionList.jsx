import React from 'react'

export default function TransactionList({ transactions, onDelete }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div style={{ textAlign: 'center', paddingTop: '48px', paddingBottom: '48px' }}>
        <p style={{ color: 'rgba(148, 163, 184, 1)', fontSize: '18px' }}>📭 No transactions yet</p>
        <p style={{ color: 'rgba(148, 163, 184, 1)', fontSize: '14px', marginTop: '8px' }}>Start by adding your first transaction</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '400px', overflowY: 'auto' }}>
      {transactions.map(transaction => (
        <div
          key={transaction.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px',
            background: 'rgba(15, 23, 42, 0.5)',
            borderRadius: '8px',
            border: '1px solid rgba(71, 85, 105, 0.5)',
            transition: 'all 300ms',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = 'rgba(71, 85, 105, 0.8)'
            e.currentTarget.style.background = 'rgba(30, 41, 59, 0.5)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = 'rgba(71, 85, 105, 0.5)'
            e.currentTarget.style.background = 'rgba(15, 23, 42, 0.5)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: transaction.type === 'income' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              color: transaction.type === 'income' ? '#86efac' : '#fca5a5',
              fontSize: '18px'
            }}>
              {transaction.type === 'income' ? '📥' : '📤'}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, color: 'rgba(241, 245, 249, 1)', margin: '0 0 4px 0' }}>{transaction.category}</p>
              <p style={{ fontSize: '12px', color: 'rgba(148, 163, 184, 1)', margin: '0' }}>
                {new Date(transaction.date).toLocaleDateString()} {transaction.description && `• ${transaction.description}`}
              </p>
            </div>
          </div>
          
          <span style={{
            fontSize: '18px',
            fontWeight: 700,
            color: transaction.type === 'income' ? '#86efac' : '#fca5a5',
            fontFamily: 'Courier New, monospace'
          }}>
            {transaction.type === 'income' ? '+' : '-'}${parseFloat(transaction.amount).toFixed(2)}
          </span>
        </div>
      ))}
    </div>
  )
}
