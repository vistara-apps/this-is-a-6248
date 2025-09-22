import React from 'react'
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react'

const MarketInsightCard = ({ 
  market, 
  price, 
  change, 
  volume, 
  prediction, 
  confidence, 
  variant = 'neutral' 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'positive':
        return 'border-green-500/20 bg-green-500/5'
      case 'negative':
        return 'border-red-500/20 bg-red-500/5'
      default:
        return 'border-gray-600/20 bg-gray-500/5'
    }
  }

  const getChangeIcon = () => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-400" />
    if (change < 0) return <TrendingDown className="w-4 h-4 text-red-400" />
    return <Minus className="w-4 h-4 text-gray-400" />
  }

  const getChangeColor = () => {
    if (change > 0) return 'text-green-400'
    if (change < 0) return 'text-red-400'
    return 'text-gray-400'
  }

  const getPredictionColor = () => {
    switch (prediction) {
      case 'bullish':
        return 'text-green-400 bg-green-900/20'
      case 'bearish':
        return 'text-red-400 bg-red-900/20'
      default:
        return 'text-gray-400 bg-gray-900/20'
    }
  }

  return (
    <div className={`card p-6 border ${getVariantStyles()} hover:border-opacity-40 transition-all duration-200`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-text-primary text-lg">{market}</h3>
            <p className="text-text-muted text-sm mt-1">Prediction Market</p>
          </div>
          <Activity className="w-5 h-5 text-primary animate-pulse-slow" />
        </div>

        {/* Price and Change */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-text-primary">
              ${price.toFixed(2)}
            </p>
            <div className="flex items-center space-x-1 mt-1">
              {getChangeIcon()}
              <span className={`text-sm font-medium ${getChangeColor()}`}>
                {change > 0 ? '+' : ''}{(change * 100).toFixed(1)}%
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-text-muted text-sm">Volume</p>
            <p className="text-text-primary font-medium">
              {volume.toLocaleString()}
            </p>
          </div>
        </div>

        {/* AI Prediction */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-text-muted text-sm">AI Prediction</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPredictionColor()}`}>
              {prediction.toUpperCase()}
            </span>
          </div>
          
          {/* Confidence Bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-muted">Confidence</span>
              <span className="text-text-primary font-medium">
                {(confidence * 100).toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${confidence * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full bg-surface hover:bg-gray-700 text-text-primary py-2 px-4 rounded-md text-sm font-medium transition-colors border border-gray-600">
          View Details
        </button>
      </div>
    </div>
  )
}

export default MarketInsightCard