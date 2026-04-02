import React from 'react'

export default function TransactionList({ transactions, onDelete }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500 text-lg">📭 No transactions yet</p>
        <p className="text-slate-600 text-sm">Start by adding your first transaction</p>
      </div>
    )
  }

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {transactions.map(transaction => (
        <div
          key={transaction.id}
          className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:bg-slate-800/50 group"
        >
          <div className="flex items-center gap-4 flex-1">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${transaction.type === 'income' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {transaction.type === 'income' ? '📥' : '📤'}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-100">{transaction.category}</p>
              <p className="text-xs text-slate-500">
                {new Date(transaction.date).toLocaleDateString()} {transaction.description && `• ${transaction.description}`}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className={`text-lg font-bold ${transaction.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
              {transaction.type === 'income' ? '+' : '-'}${parseFloat(transaction.amount).toFixed(2)}
            </span>
            <button
              onClick={() => onDelete(transaction.id)}
              className="btn-danger opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
