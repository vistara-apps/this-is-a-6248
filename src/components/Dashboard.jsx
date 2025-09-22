import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Shield, Activity, Brain } from 'lucide-react'
import { MarketInsightCard } from './MarketInsightCard'
import { PortfolioChart } from './PortfolioChart'
import { NotificationBanner } from './NotificationBanner'
import { usePortfolioStore } from '../stores/portfolioStore'
import { generateMockMarketData } from '../services/mockData'

export function Dashboard() {
  const { portfolio, trades, isLoading } = usePortfolioStore()
  const [marketData, setMarketData] = useState([])
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'info',
      message: 'AI strategy successfully rebalanced your portfolio (+2.3% optimization)',
      timestamp: new Date(Date.now() - 30 * 60 * 1000)
    },
    {
      id: 2,
      type: 'warning', 
      message: 'High volatility detected in Election 2024 market - hedge ratio increased to 35%',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
    }
  ])

  useEffect(() => {
    setMarketData(generateMockMarketData())
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading portfolio data...</p>
        </div>
      </div>
    )
  }

  const stats = [
    {
      title: 'Total Portfolio Value',
      value: `$${portfolio?.totalValue?.toLocaleString() || '0'}`,
      change: portfolio?.performance?.daily || 0,
      icon: DollarSign,
      positive: (portfolio?.performance?.daily || 0) >= 0
    },
    {
      title: 'Active Strategies',
      value: '3',
      change: null,
      icon: Brain,
      positive: true
    },
    {
      title: 'Hedge Ratio',
      value: '32%',
      change: 5,
      icon: Shield,
      positive: true
    },
    {
      title: 'Weekly Performance',
      value: `${portfolio?.performance?.weekly || 0}%`,
      change: portfolio?.performance?.weekly || 0,
      icon: Activity,
      positive: (portfolio?.performance?.weekly || 0) >= 0
    }
  ]

  return (
    <div className="space-y-8">
      {/* Notifications */}
      <div className="space-y-4">
        {notifications.map((notification) => (
          <NotificationBanner
            key={notification.id}
            type={notification.type}
            message={notification.message}
            onDismiss={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
          />
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                  {stat.change !== null && (
                    <div className={`flex items-center mt-2 ${
                      stat.positive ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {stat.positive ? (
                        <TrendingUp className="w-4 h-4 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 mr-1" />
                      )}
                      <span className="text-sm">{Math.abs(stat.change)}%</span>
                    </div>
                  )}
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Portfolio Performance Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-foreground mb-6">Portfolio Performance</h3>
        <PortfolioChart />
      </div>

      {/* Market Insights */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-6">AI Market Insights</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {marketData.map((market) => (
            <MarketInsightCard
              key={market.id}
              market={market}
              variant={
                market.aiSignal === 'BULLISH' ? 'positive' :
                market.aiSignal === 'BEARISH' ? 'negative' : 'neutral'
              }
            />
          ))}
        </div>
      </div>

      {/* Recent Trades */}
      <div className="card">
        <h3 className="text-lg font-semibold text-foreground mb-6">Recent AI Trades</h3>
        <div className="space-y-4">
          {trades.slice(0, 5).map((trade) => (
            <div key={trade.tradeId} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
              <div className="flex items-center space-x-4">
                <div className={`w-2 h-2 rounded-full ${
                  trade.type === 'BUY' ? 'bg-green-500' : 'bg-red-500'
                }`} />
                <div>
                  <p className="text-sm font-medium text-foreground">{trade.market}</p>
                  <p className="text-xs text-muted-foreground">{trade.reason}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">
                  {trade.type} {trade.quantity} @ ${trade.price}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(trade.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}