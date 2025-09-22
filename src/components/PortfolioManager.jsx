import React, { useState } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Activity, RefreshCw } from 'lucide-react'
import { usePortfolioStore } from '../stores/portfolioStore'
import { AIService } from '../services/aiService'

export function PortfolioManager() {
  const { portfolio, trades, updatePortfolio } = usePortfolioStore()
  const [isRebalancing, setIsRebalancing] = useState(false)
  const [riskAnalysis, setRiskAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleRebalance = async () => {
    setIsRebalancing(true)
    // Simulate rebalancing
    setTimeout(() => {
      updatePortfolio({ 
        lastRebalanced: new Date().toISOString(),
        totalValue: portfolio.totalValue * (1 + (Math.random() * 0.04 - 0.02)) // Random +/-2%
      })
      setIsRebalancing(false)
    }, 2000)
  }

  const handleRiskAnalysis = async () => {
    setIsAnalyzing(true)
    try {
      const analysis = await AIService.analyzeRisk(portfolio)
      setRiskAnalysis(analysis)
    } catch (error) {
      console.error('Risk analysis failed:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  if (!portfolio) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading portfolio...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Portfolio Manager</h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={handleRiskAnalysis}
            disabled={isAnalyzing}
            className="btn btn-secondary flex items-center space-x-2"
          >
            <Activity className="w-4 h-4" />
            <span>{isAnalyzing ? 'Analyzing...' : 'AI Risk Analysis'}</span>
          </button>
          <button
            onClick={handleRebalance}
            disabled={isRebalancing}
            className="btn btn-primary flex items-center space-x-2"
          >
            <RefreshCw className={`w-4 h-4 ${isRebalancing ? 'animate-spin' : ''}`} />
            <span>{isRebalancing ? 'Rebalancing...' : 'Rebalance Portfolio'}</span>
          </button>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="text-2xl font-bold text-foreground">
                ${portfolio.totalValue.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Daily P&L</p>
              <p className={`text-2xl font-bold ${
                portfolio.performance.daily >= 0 ? 'text-green-500' : 'text-red-500'
              }`}>
                {portfolio.performance.daily >= 0 ? '+' : ''}
                {portfolio.performance.daily.toFixed(2)}%
              </p>
            </div>
            {portfolio.performance.daily >= 0 ? (
              <TrendingUp className="w-8 h-8 text-green-500" />
            ) : (
              <TrendingDown className="w-8 h-8 text-red-500" />
            )}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Last Rebalanced</p>
              <p className="text-lg font-medium text-foreground">
                {new Date(portfolio.lastRebalanced).toLocaleDateString()}
              </p>
              <p className="text-sm text-muted-foreground">
                {new Date(portfolio.lastRebalanced).toLocaleTimeString()}
              </p>
            </div>
            <RefreshCw className="w-8 h-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Risk Analysis Results */}
      {riskAnalysis && (
        <div className="card">
          <h3 className="text-lg font-semibold text-foreground mb-6">AI Risk Analysis</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {riskAnalysis.riskScore.toFixed(0)}
              </div>
              <div className="text-sm text-muted-foreground">Risk Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {riskAnalysis.maxDrawdown.toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Max Drawdown</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {riskAnalysis.volatility.toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Volatility</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {(riskAnalysis.correlationRisk * 100).toFixed(0)}%
              </div>
              <div className="text-sm text-muted-foreground">Correlation Risk</div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-3">AI Recommendations</h4>
            <ul className="space-y-2">
              {riskAnalysis.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Holdings */}
      <div className="card">
        <h3 className="text-lg font-semibold text-foreground mb-6">Current Holdings</h3>
        
        <div className="space-y-4">
          {portfolio.holdings.map((holding, index) => (
            <div key={index} className="p-4 bg-background rounded-lg border border-border">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-medium text-foreground">{holding.market}</h4>
                  <p className="text-sm text-muted-foreground">{holding.position}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-medium text-foreground">
                    ${holding.value.toLocaleString()}
                  </div>
                  <div className={`text-sm ${
                    holding.pnl >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {holding.pnl >= 0 ? '+' : ''}${holding.pnl} ({holding.pnlPercent.toFixed(2)}%)
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Quantity: </span>
                  <span className="text-foreground">{holding.quantity}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Avg Price: </span>
                  <span className="text-foreground">${holding.avgPrice}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Current: </span>
                  <span className="text-foreground">${holding.currentPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Trades */}
      <div className="card">
        <h3 className="text-lg font-semibold text-foreground mb-6">Trade History</h3>
        
        <div className="space-y-3">
          {trades.map((trade) => (
            <div key={trade.tradeId} className="flex items-center justify-between p-3 bg-background rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${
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
                  {new Date(trade.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}