import React from 'react'
import { useApp } from '../context/AppContext'
import MarketInsightCard from './MarketInsightCard'
import NotificationBanner from './NotificationBanner'
import { TrendingUp, TrendingDown, DollarSign, Activity, Bot, Shield } from 'lucide-react'

const DashboardLayout = () => {
  const { user, strategies, portfolios, marketData, notifications } = useApp()

  const totalPortfolioValue = portfolios.reduce((sum, portfolio) => sum + portfolio.totalValue, 0)
  const activeStrategies = strategies.filter(s => s.status === 'active').length
  const avgReturn = strategies.reduce((sum, s) => sum + s.performanceMetrics.totalReturn, 0) / strategies.length

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-text-primary">
          Welcome to HedgeFlow AI
        </h1>
        <p className="text-xl text-text-muted max-w-3xl mx-auto">
          Automate your prediction market hedging with AI-powered strategies. 
          Monitor your portfolio, execute smart hedges, and stay ahead of market movements.
        </p>
      </div>

      {/* Notifications */}
      <div className="space-y-4">
        {notifications.slice(0, 2).map(notification => (
          <NotificationBanner
            key={notification.id}
            variant={notification.type}
            message={notification.message}
          />
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Total Portfolio Value</p>
              <p className="text-2xl font-bold text-text-primary">
                ${totalPortfolioValue.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Active Strategies</p>
              <p className="text-2xl font-bold text-text-primary">{activeStrategies}</p>
            </div>
            <Bot className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Avg Return</p>
              <p className="text-2xl font-bold text-green-400">
                +{(avgReturn * 100).toFixed(1)}%
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Risk Level</p>
              <p className="text-2xl font-bold text-text-primary capitalize">{user.riskProfile}</p>
            </div>
            <Shield className="w-8 h-8 text-blue-400" />
          </div>
        </div>
      </div>

      {/* Market Insights Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-text-primary">Market Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketData.map((market, index) => (
            <MarketInsightCard
              key={index}
              market={market.market}
              price={market.price}
              change={market.change}
              volume={market.volume}
              prediction={market.prediction}
              confidence={market.confidence}
              variant={market.change > 0 ? 'positive' : market.change < 0 ? 'negative' : 'neutral'}
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="btn-primary flex items-center justify-center space-x-2">
            <Bot className="w-5 h-5" />
            <span>Generate Strategy</span>
          </button>
          <button className="btn-accent flex items-center justify-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Execute Hedge</span>
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-md font-medium transition-colors flex items-center justify-center space-x-2">
            <Activity className="w-5 h-5" />
            <span>View Analytics</span>
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-md font-medium transition-colors flex items-center justify-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Market Signals</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {strategies.slice(0, 3).map(strategy => (
            <div key={strategy.strategyId} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-b-0">
              <div>
                <p className="font-medium text-text-primary">{strategy.market}</p>
                <p className="text-sm text-text-muted">
                  Return: +{(strategy.performanceMetrics.totalReturn * 100).toFixed(1)}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-text-muted">
                  {new Date(strategy.createdAt).toLocaleDateString()}
                </p>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  strategy.status === 'active' ? 'bg-green-900 text-green-300' : 'bg-gray-900 text-gray-300'
                }`}>
                  {strategy.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout