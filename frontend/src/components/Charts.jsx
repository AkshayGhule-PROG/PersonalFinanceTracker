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
      <div className="card" style={{ padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'rgba(241, 245, 249, 1)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 0 16px 0' }}>
          <span style={{ fontSize: '24px' }}>📊</span> Spending by Category
        </h3>
        {stats.byCategory && stats.byCategory.length > 0 ? (
          <Pie data={pieData} options={pieOptions} />
        ) : (
          <div style={{ textAlign: 'center', paddingTop: '48px', paddingBottom: '48px' }}>
            <p style={{ color: 'rgba(148, 163, 184, 1)' }}>No spending data available</p>
          </div>
        )}
      </div>

      <div className="card" style={{ padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'rgba(241, 245, 249, 1)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 0 24px 0' }}>
          <span style={{ fontSize: '24px' }}>💡</span> Financial Summary
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '8px', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
            <span style={{ color: 'rgba(148, 163, 184, 1)' }}>Total Income</span>
            <span style={{ fontSize: '20px', fontWeight: 700, color: '#86efac' }}>${stats.income?.toFixed(2) || '0.00'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <span style={{ color: 'rgba(148, 163, 184, 1)' }}>Total Expenses</span>
            <span style={{ fontSize: '20px', fontWeight: 700, color: '#fca5a5' }}>${stats.expenses?.toFixed(2) || '0.00'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '8px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
            <span style={{ color: 'rgba(148, 163, 184, 1)' }}>Net Amount</span>
            <span style={{ fontSize: '20px', fontWeight: 700, color: '#c4b5fd' }}>${(stats.income - stats.expenses)?.toFixed(2) || '0.00'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.15))', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
            <span style={{ color: 'rgba(203, 213, 225, 1)', fontWeight: 600 }}>Savings Rate</span>
            <span style={{ fontSize: '20px', fontWeight: 700, color: '#60a5fa' }}>{stats.savingsRate}%</span>
          </div>
        </div>
      </div>
    </>
  )
}
