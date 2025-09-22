import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { TrendingUp, TrendingDown, Brain, Signal, Activity, Zap } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const MarketInsights = () => {
  const { marketData, generatePrediction } = useApp()
  const [selectedMarket, setSelectedMarket] = useState(marketData[0]?.market || '')
  const [isGenerating, setIsGenerating] = useState(false)
  const [predictions, setPredictions] = useState([])

  const handleGeneratePrediction = async () => {
    if (!selectedMarket) return

    setIsGenerating(true)
    try {
      const prediction = await generatePrediction(selectedMarket)
      setPredictions(prev => [prediction, ...prev.slice(0, 4)])
    } catch (error) {
      console.error('Error generating prediction:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  // Mock data for trend analysis
  const trendData = [
    { time: '00:00', value: 0.48, volume: 12000 },
    { time: '04:00', value: 0.51, volume: 15000 },
    { time: '08:00', value: 0.49, volume: 18000 },
    { time: '12:00', value: 0.53, volume: 22000 },
    { time: '16:00', value: 0.52, volume: 19000 },
    { time: '20:00', value: 0.55, volume: 16000 },
    { time: '24:00', value: 0.52, volume: 14000 }
  ]

  const signalStrength = [
    { signal: 'Momentum', strength: 78 },
    { signal: 'Volume', strength: 65 },
    { signal: 'Sentiment', strength: 82 },
    { signal: 'Technical', strength: 71 }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-text-primary">
          Market Insights & Analytics
        </h1>
        <p className="text-xl text-text-muted max-w-3xl mx-auto">
          AI-powered market analysis, predictive signals, and real-time insights for prediction markets.
        </p>
      </div>

      {/* Market Selector & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="card p-6">
            <label className="block text-text-primary font-medium mb-2">
              Select Market
            </label>
            <select
              value={selectedMarket}
              onChange={(e) => setSelectedMarket(e.target.value)}
              className="w-full bg-surface border border-gray-600 rounded-md px-4 py-3 text-text-primary focus:border-primary focus:outline-none"
            >
              {marketData.map(market => (
                <option key={market.market} value={market.market}>
                  {market.market}
                </option>
              ))}
            </select>
            
            <button
              onClick={handleGeneratePrediction}
              disabled={isGenerating}
              className="w-full mt-4 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <Brain className={`w-5 h-5 ${isGenerating ? 'animate-pulse' : ''}`} />
              <span>{isGenerating ? 'Analyzing...' : 'Generate Prediction'}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {marketData.slice(0, 3).map((market, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-text-primary text-sm">{market.market}</h3>
                <Activity className="w-5 h-5 text-accent animate-pulse-slow" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-text-primary">${market.price.toFixed(2)}</span>
                  <div className={`flex items-center space-x-1 ${
                    market.change > 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {market.change > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    <span className="text-sm font-medium">
                      {market.change > 0 ? '+' : ''}{(market.change * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="text-sm text-text-muted">
                  Vol: {market.volume.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Price Trend */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            <span>Price Trend (24h)</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" fontSize={12} />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(220, 20%, 15%)', 
                    border: '1px solid hsl(220, 20%, 25%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => [`$${value.toFixed(2)}`, 'Price']}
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

        {/* Signal Strength */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-6 flex items-center space-x-2">
            <Signal className="w-5 h-5 text-accent" />
            <span>Signal Strength</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={signalStrength} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis type="number" stroke="#9CA3AF" fontSize={12} />
                <YAxis dataKey="signal" type="category" stroke="#9CA3AF" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(220, 20%, 15%)', 
                    border: '1px solid hsl(220, 20%, 25%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => [`${value}%`, 'Strength']}
                />
                <Bar dataKey="strength" fill="#f97316" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Predictions */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-6 flex items-center space-x-2">
          <Zap className="w-5 h-5 text-accent" />
          <span>Recent AI Predictions</span>
        </h3>
        
        {predictions.length > 0 ? (
          <div className="space-y-4">
            {predictions.map((prediction, index) => (
              <div key={index} className="bg-surface rounded-lg p-4 border border-gray-600">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-text-primary">{prediction.market}</h4>
                    <p className="text-text-muted text-sm">
                      {new Date(prediction.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      prediction.prediction === 'bullish' 
                        ? 'bg-green-900/20 text-green-400' 
                        : prediction.prediction === 'bearish'
                        ? 'bg-red-900/20 text-red-400'
                        : 'bg-gray-900/20 text-gray-400'
                    }`}>
                      {prediction.prediction.toUpperCase()}
                    </span>
                    <p className="text-text-muted text-sm mt-1">
                      {(prediction.confidence * 100).toFixed(0)}% confidence
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Brain className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-muted">
              No predictions generated yet. Select a market and generate your first AI prediction.
            </p>
          </div>
        )}
      </div>

      {/* Market Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 text-center">
          <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
          <h4 className="font-semibold text-text-primary mb-2">Bullish Markets</h4>
          <p className="text-2xl font-bold text-green-400">
            {marketData.filter(m => m.prediction === 'bullish').length}
          </p>
        </div>
        
        <div className="card p-6 text-center">
          <TrendingDown className="w-8 h-8 text-red-400 mx-auto mb-3" />
          <h4 className="font-semibold text-text-primary mb-2">Bearish Markets</h4>
          <p className="text-2xl font-bold text-red-400">
            {marketData.filter(m => m.prediction === 'bearish').length}
          </p>
        </div>
        
        <div className="card p-6 text-center">
          <Activity className="w-8 h-8 text-gray-400 mx-auto mb-3" />
          <h4 className="font-semibold text-text-primary mb-2">Neutral Markets</h4>
          <p className="text-2xl font-bold text-gray-400">
            {marketData.filter(m => m.prediction === 'neutral').length}
          </p>
        </div>
      </div>
    </div>
  )
}

export default MarketInsights