import React from 'react'
import { Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement)

export default function Charts({ stats }) {
  const pieData = {
    labels: stats.byCategory?.map(c => c.category) || [],
    datasets: [{
      label: 'Spending by Category',
      data: stats.byCategory?.map(c => c.total) || [],
      backgroundColor: [
        '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
        '#EC4899', '#14B8A6', '#6366F1', '#F97316', '#06B6D4'
      ],
      borderColor: '#1E293B',
      borderWidth: 2
    }]
  }

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#CBD5E1',
          font: { size: 12, weight: '500' },
          padding: 20,
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        titleColor: '#F1F5F9',
        bodyColor: '#E2E8F0',
        borderColor: '#475569',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
      }
    }
  }

  return (
    <>
      <div className="glass-light p-6 rounded-xl">
        <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
          <span className="text-2xl">📊</span> Spending by Category
        </h3>
        {stats.byCategory && stats.byCategory.length > 0 ? (
          <Pie data={pieData} options={pieOptions} />
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500">No spending data available</p>
          </div>
        )}
      </div>

      <div className="glass-light p-6 rounded-xl">
        <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center gap-2">
          <span className="text-2xl">💡</span> Financial Summary
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-green-500/30">
            <span className="text-slate-400">Total Income</span>
            <span className="text-2xl font-bold text-green-400">${stats.income?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-red-500/30">
            <span className="text-slate-400">Total Expenses</span>
            <span className="text-2xl font-bold text-red-400">${stats.expenses?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-purple-500/30">
            <span className="text-slate-400">Net Amount</span>
            <span className="text-2xl font-bold text-purple-400">${(stats.income - stats.expenses)?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-500/30">
            <span className="text-slate-300 font-semibold">Savings Rate</span>
            <span className="text-2xl font-bold text-blue-400">{stats.savingsRate}%</span>
          </div>
        </div>
      </div>
    </>
  )
}
