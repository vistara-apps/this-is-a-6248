import React, { useState } from 'react'
import { Brain, TrendingUp, Shield, Settings, Play, Pause } from 'lucide-react'
import { AIService } from '../services/aiService'
import { usePortfolioStore } from '../stores/portfolioStore'
import { useUserStore } from '../stores/userStore'
import { generateMockStrategies } from '../services/mockData'

export function StrategyConfigurator() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [newStrategy, setNewStrategy] = useState(null)
  const [strategies, setStrategies] = useState(generateMockStrategies())
  const [selectedStrategy, setSelectedStrategy] = useState(null)
  const { addStrategy } = usePortfolioStore()
  const { user } = useUserStore()

  const [strategyParams, setStrategyParams] = useState({
    market: 'Election 2024',
    riskTolerance: user?.riskProfile?.tolerance || 'Medium',
    timeHorizon: '7d',
    maxInvestment: 5000
  })

  const handleGenerateStrategy = async () => {
    setIsGenerating(true)
    try {
      const strategy = await AIService.generateStrategy(strategyParams)
      setNewStrategy(strategy)
    } catch (error) {
      console.error('Failed to generate strategy:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleApproveStrategy = () => {
    if (newStrategy) {
      const strategyWithId = {
        ...newStrategy,
        market: strategyParams.market,
        status: 'Active',
        performance: {
          totalReturn: 0,
          sharpeRatio: 0,
          winRate: 0,
          avgHoldTime: '0 days'
        }
      }
      addStrategy(strategyWithId)
      setStrategies(prev => [...prev, strategyWithId])
      setNewStrategy(null)
    }
  }

  const toggleStrategy = (strategyId) => {
    setStrategies(prev => prev.map(s => 
      s.strategyId === strategyId 
        ? { ...s, status: s.status === 'Active' ? 'Paused' : 'Active' }
        : s
    ))
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">AI Strategy Generator</h2>
        <div className="text-sm text-muted-foreground">
          Powered by advanced machine learning models
        </div>
      </div>

      {/* Strategy Configuration */}
      <div className="card">
        <h3 className="text-lg font-semibold text-foreground mb-6">Generate New Strategy</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Target Market
            </label>
            <select 
              className="w-full p-3 bg-background border border-border rounded-md text-foreground"
              value={strategyParams.market}
              onChange={(e) => setStrategyParams(prev => ({ ...prev, market: e.target.value }))}
            >
              <option value="Election 2024">Election 2024 - Presidential Winner</option>
              <option value="AI Regulation">AI Regulation Bill 2024</option>
              <option value="Fed Rates">Federal Reserve Rate Decisions</option>
              <option value="Climate Policy">Climate Policy Implementation</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Risk Tolerance
            </label>
            <select 
              className="w-full p-3 bg-background border border-border rounded-md text-foreground"
              value={strategyParams.riskTolerance}
              onChange={(e) => setStrategyParams(prev => ({ ...prev, riskTolerance: e.target.value }))}
            >
              <option value="Low">Low - Conservative approach</option>
              <option value="Medium">Medium - Balanced risk/reward</option>
              <option value="High">High - Aggressive growth</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Time Horizon
            </label>
            <select 
              className="w-full p-3 bg-background border border-border rounded-md text-foreground"
              value={strategyParams.timeHorizon}
              onChange={(e) => setStrategyParams(prev => ({ ...prev, timeHorizon: e.target.value }))}
            >
              <option value="1d">1 Day - Scalping</option>
              <option value="7d">7 Days - Short-term</option>
              <option value="30d">30 Days - Medium-term</option>
              <option value="90d">90 Days - Long-term</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Maximum Investment ($)
            </label>
            <input
              type="number"
              className="w-full p-3 bg-background border border-border rounded-md text-foreground"
              value={strategyParams.maxInvestment}
              onChange={(e) => setStrategyParams(prev => ({ ...prev, maxInvestment: Number(e.target.value) }))}
              min="100"
              max="50000"
              step="100"
            />
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={handleGenerateStrategy}
            disabled={isGenerating}
            className="btn btn-primary flex items-center space-x-2"
          >
            <Brain className="w-4 h-4" />
            <span>{isGenerating ? 'Generating Strategy...' : 'Generate AI Strategy'}</span>
          </button>
        </div>
      </div>

      {/* Generated Strategy Preview */}
      {newStrategy && (
        <div className="card border-2 border-accent/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">AI-Generated Strategy</h3>
            <div className="text-sm text-accent font-medium">Ready for Approval</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 bg-background rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-lg font-bold text-foreground">
                {newStrategy.expectedReturn.toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Expected Return</div>
            </div>

            <div className="text-center p-4 bg-background rounded-lg">
              <Shield className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-lg font-bold text-foreground">
                {newStrategy.maxDrawdown.toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Max Drawdown</div>
            </div>

            <div className="text-center p-4 bg-background rounded-lg">
              <Settings className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="text-lg font-bold text-foreground">
                {newStrategy.riskLevel}
              </div>
              <div className="text-sm text-muted-foreground">Risk Level</div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-foreground mb-2">{newStrategy.name}</h4>
              <p className="text-sm text-muted-foreground">{newStrategy.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Entry Threshold: </span>
                <span className="text-foreground">{(newStrategy.parameters.entryThreshold * 100).toFixed(1)}%</span>
              </div>
              <div>
                <span className="text-muted-foreground">Exit Threshold: </span>
                <span className="text-foreground">{(newStrategy.parameters.exitThreshold * 100).toFixed(1)}%</span>
              </div>
              <div>
                <span className="text-muted-foreground">Hedge Ratio: </span>
                <span className="text-foreground">{(newStrategy.parameters.hedgeRatio * 100).toFixed(0)}%</span>
              </div>
              <div>
                <span className="text-muted-foreground">Risk Tolerance: </span>
                <span className="text-foreground">{newStrategy.parameters.riskTolerance}</span>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 mt-6">
            <button
              onClick={handleApproveStrategy}
              className="btn btn-accent flex items-center space-x-2"
            >
              <Play className="w-4 h-4" />
              <span>Approve & Activate</span>
            </button>
            <button
              onClick={() => setNewStrategy(null)}
              className="btn btn-secondary"
            >
              Discard
            </button>
          </div>
        </div>
      )}

      {/* Active Strategies */}
      <div className="card">
        <h3 className="text-lg font-semibold text-foreground mb-6">Active Strategies</h3>
        
        <div className="space-y-4">
          {strategies.map((strategy) => (
            <div
              key={strategy.strategyId}
              className="p-6 bg-background rounded-lg border border-border hover:border-border/60 transition-colors cursor-pointer"
              onClick={() => setSelectedStrategy(
                selectedStrategy?.strategyId === strategy.strategyId ? null : strategy
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    strategy.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'
                  }`} />
                  <div>
                    <h4 className="font-medium text-foreground">{strategy.name}</h4>
                    <p className="text-sm text-muted-foreground">{strategy.market}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">
                      {strategy.performance.totalReturn >= 0 ? '+' : ''}
                      {strategy.performance.totalReturn.toFixed(1)}%
                    </div>
                    <div className="text-xs text-muted-foreground">Total Return</div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleStrategy(strategy.strategyId)
                    }}
                    className={`btn ${strategy.status === 'Active' ? 'btn-secondary' : 'btn-primary'}`}
                  >
                    {strategy.status === 'Active' ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Resume
                      </>
                    )}
                  </button>
                </div>
              </div>

              {selectedStrategy?.strategyId === strategy.strategyId && (
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-lg font-bold text-foreground">
                        {strategy.performance.sharpeRatio.toFixed(2)}
                      </div>
                      <div className="text-sm text-muted-foreground">Sharpe Ratio</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-foreground">
                        {strategy.performance.winRate}%
                      </div>
                      <div className="text-sm text-muted-foreground">Win Rate</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-foreground">
                        {strategy.performance.avgHoldTime}
                      </div>
                      <div className="text-sm text-muted-foreground">Avg Hold Time</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-foreground">
                        {strategy.maxDrawdown.toFixed(1)}%
                      </div>
                      <div className="text-sm text-muted-foreground">Max Drawdown</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}