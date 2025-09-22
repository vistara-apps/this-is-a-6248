import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Bot, Settings, TrendingUp, Shield, Play, Pause } from 'lucide-react'

const StrategyConfigurator = ({ variant = 'simple' }) => {
  const { strategies, marketData, generateStrategy, user } = useApp()
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedMarket, setSelectedMarket] = useState('')
  const [riskLevel, setRiskLevel] = useState(user.riskProfile)
  const [maxPosition, setMaxPosition] = useState(1000)
  const [autoRebalance, setAutoRebalance] = useState(true)

  const handleGenerateStrategy = async () => {
    if (!selectedMarket) return

    setIsGenerating(true)
    try {
      const market = marketData.find(m => m.market === selectedMarket)
      await generateStrategy(market, riskLevel)
    } catch (error) {
      console.error('Error generating strategy:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const toggleStrategyStatus = (strategyId) => {
    // This would update the strategy status in a real app
    console.log('Toggling strategy:', strategyId)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-text-primary">
          AI Strategy Generator
        </h1>
        <p className="text-xl text-text-muted max-w-3xl mx-auto">
          Create optimized trading strategies powered by AI analysis of market trends and historical data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Strategy Configuration */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h2 className="text-2xl font-semibold text-text-primary mb-6 flex items-center space-x-2">
              <Settings className="w-6 h-6 text-accent" />
              <span>Configure New Strategy</span>
            </h2>

            <div className="space-y-6">
              {/* Market Selection */}
              <div>
                <label className="block text-text-primary font-medium mb-2">
                  Target Market
                </label>
                <select
                  value={selectedMarket}
                  onChange={(e) => setSelectedMarket(e.target.value)}
                  className="w-full bg-surface border border-gray-600 rounded-md px-4 py-3 text-text-primary focus:border-primary focus:outline-none"
                >
                  <option value="">Select a market...</option>
                  {marketData.map(market => (
                    <option key={market.market} value={market.market}>
                      {market.market}
                    </option>
                  ))}
                </select>
              </div>

              {/* Risk Level */}
              <div>
                <label className="block text-text-primary font-medium mb-2">
                  Risk Tolerance
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {['conservative', 'moderate', 'aggressive'].map(level => (
                    <button
                      key={level}
                      onClick={() => setRiskLevel(level)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        riskLevel === level
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-gray-600 bg-surface text-text-muted hover:border-gray-500'
                      }`}
                    >
                      <div className="text-center">
                        <Shield className="w-6 h-6 mx-auto mb-2" />
                        <span className="font-medium capitalize">{level}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Settings */}
              {variant === 'advanced' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-text-primary font-medium mb-2">
                      Maximum Position Size ($)
                    </label>
                    <input
                      type="number"
                      value={maxPosition}
                      onChange={(e) => setMaxPosition(Number(e.target.value))}
                      className="w-full bg-surface border border-gray-600 rounded-md px-4 py-3 text-text-primary focus:border-primary focus:outline-none"
                      min="100"
                      step="100"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-text-primary font-medium">Auto-Rebalancing</label>
                      <p className="text-text-muted text-sm">Automatically rebalance portfolio based on market conditions</p>
                    </div>
                    <button
                      onClick={() => setAutoRebalance(!autoRebalance)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        autoRebalance ? 'bg-primary' : 'bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          autoRebalance ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerateStrategy}
                disabled={!selectedMarket || isGenerating}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <Bot className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{isGenerating ? 'Generating Strategy...' : 'Generate AI Strategy'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Strategies Sidebar */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              <span>Active Strategies</span>
            </h3>

            <div className="space-y-4">
              {strategies.filter(s => s.status === 'active').map(strategy => (
                <div key={strategy.strategyId} className="bg-surface rounded-lg p-4 border border-gray-600">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-text-primary text-sm">{strategy.market}</h4>
                      <p className="text-text-muted text-xs mt-1">
                        Created {new Date(strategy.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleStrategyStatus(strategy.strategyId)}
                      className="text-green-400 hover:text-green-300 transition-colors"
                    >
                      <Pause className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Return</span>
                      <span className="text-green-400 font-medium">
                        +{(strategy.performanceMetrics.totalReturn * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Sharpe Ratio</span>
                      <span className="text-text-primary">
                        {strategy.performanceMetrics.sharpeRatio.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Max Drawdown</span>
                      <span className="text-red-400">
                        -{(strategy.performanceMetrics.maxDrawdown * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {strategies.filter(s => s.status === 'active').length === 0 && (
                <p className="text-text-muted text-center py-8">
                  No active strategies yet. Generate your first strategy to get started.
                </p>
              )}
            </div>
          </div>

          {/* Performance Summary */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-text-primary mb-4">
              Performance Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-muted">Total Strategies</span>
                <span className="text-text-primary font-medium">{strategies.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Avg Return</span>
                <span className="text-green-400 font-medium">
                  +{((strategies.reduce((sum, s) => sum + s.performanceMetrics.totalReturn, 0) / strategies.length || 0) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Best Performer</span>
                <span className="text-text-primary font-medium">
                  +{(Math.max(...strategies.map(s => s.performanceMetrics.totalReturn)) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StrategyConfigurator