import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from 'recharts'
import { DollarSign, TrendingUp, Shield, Activity, RefreshCw } from 'lucide-react'

const PortfolioManager = ({ variant = 'overview' }) => {
  const { portfolios, executeHedge } = useApp()
  const [selectedPortfolio, setSelectedPortfolio] = useState(portfolios[0]?.portfolioId || '')
  const [isRebalancing, setIsRebalancing] = useState(false)

  const portfolio = portfolios.find(p => p.portfolioId === selectedPortfolio)
  
  const handleRebalance = async () => {
    if (!portfolio) return
    
    setIsRebalancing(true)
    try {
      await executeHedge(portfolio.portfolioId, { type: 'rebalance' })
    } catch (error) {
      console.error('Error rebalancing:', error)
    } finally {
      setIsRebalancing(false)
    }
  }

  // Mock data for charts
  const pieData = portfolio?.holdings.map((holding, index) => ({
    name: holding.asset,
    value: holding.value,
    color: index === 0 ? '#3b82f6' : index === 1 ? '#f97316' : '#10b981'
  })) || []

  const performanceData = [
    { date: '1W ago', value: 7200 },
    { date: '6D ago', value: 7350 },
    { date: '5D ago', value: 7100 },
    { date: '4D ago', value: 7400 },
    { date: '3D ago', value: 7550 },
    { date: '2D ago', value: 7650 },
    { date: '1D ago', value: 7700 },
    { date: 'Today', value: portfolio?.totalValue || 7700 }
  ]

  if (!portfolio) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text-primary mb-4">No Portfolio Found</h1>
        <p className="text-text-muted">Create your first portfolio to get started.</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-text-primary">
          Portfolio Manager
        </h1>
        <p className="text-xl text-text-muted max-w-3xl mx-auto">
          Monitor your portfolio performance, manage holdings, and execute automated hedging strategies.
        </p>
      </div>

      {/* Portfolio Selector */}
      {portfolios.length > 1 && (
        <div className="card p-6">
          <label className="block text-text-primary font-medium mb-2">
            Select Portfolio
          </label>
          <select
            value={selectedPortfolio}
            onChange={(e) => setSelectedPortfolio(e.target.value)}
            className="w-full max-w-md bg-surface border border-gray-600 rounded-md px-4 py-3 text-text-primary focus:border-primary focus:outline-none"
          >
            {portfolios.map(p => (
              <option key={p.portfolioId} value={p.portfolioId}>
                {p.market} - ${p.totalValue.toLocaleString()}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Portfolio Value</p>
              <p className="text-2xl font-bold text-text-primary">
                ${portfolio.totalValue.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Holdings</p>
              <p className="text-2xl font-bold text-text-primary">{portfolio.holdings.length}</p>
            </div>
            <Activity className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">24h Change</p>
              <p className="text-2xl font-bold text-green-400">+2.3%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Last Rebalanced</p>
              <p className="text-sm font-medium text-text-primary">
                {new Date(portfolio.lastRebalanced).toLocaleDateString()}
              </p>
            </div>
            <Shield className="w-8 h-8 text-blue-400" />
          </div>
        </div>
      </div>

      {variant === 'overview' ? (
        /* Overview Layout */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Holdings Breakdown */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-text-primary mb-6">Holdings Breakdown</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Value']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Performance Chart */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-text-primary mb-6">Performance (7 Days)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(220, 20%, 15%)', 
                      border: '1px solid hsl(220, 20%, 25%)',
                      borderRadius: '8px'
                    }}
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Value']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        /* Detailed Layout */
        <div className="space-y-8">
          {/* Holdings Table */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-text-primary mb-6">Detailed Holdings</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left text-text-muted font-medium pb-3">Asset</th>
                    <th className="text-right text-text-muted font-medium pb-3">Quantity</th>
                    <th className="text-right text-text-muted font-medium pb-3">Value</th>
                    <th className="text-right text-text-muted font-medium pb-3">Allocation</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolio.holdings.map((holding, index) => (
                    <tr key={index} className="border-b border-gray-700 last:border-b-0">
                      <td className="py-4 text-text-primary font-medium">{holding.asset}</td>
                      <td className="py-4 text-right text-text-primary">{holding.quantity}</td>
                      <td className="py-4 text-right text-text-primary">${holding.value.toLocaleString()}</td>
                      <td className="py-4 text-right text-text-primary">
                        {((holding.value / portfolio.totalValue) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Portfolio Actions</h3>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleRebalance}
            disabled={isRebalancing}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <RefreshCw className={`w-5 h-5 ${isRebalancing ? 'animate-spin' : ''}`} />
            <span>{isRebalancing ? 'Rebalancing...' : 'Rebalance Portfolio'}</span>
          </button>
          <button className="btn-accent flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Execute Hedge</span>
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-md font-medium transition-colors">
            Export Data
          </button>
        </div>
      </div>
    </div>
  )
}

export default PortfolioManager