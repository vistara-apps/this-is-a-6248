import React from 'react'
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react'
import clsx from 'clsx'

export function MarketInsightCard({ market, variant = 'neutral' }) {
  const getSignalIcon = () => {
    switch (market.aiSignal) {
      case 'BULLISH':
        return <TrendingUp className="w-5 h-5 text-green-500" />
      case 'BEARISH':
        return <TrendingDown className="w-5 h-5 text-red-500" />
      default:
        return <Minus className="w-5 h-5 text-yellow-500" />
    }
  }

  const getVariantStyles = () => {
    switch (variant) {
      case 'positive':
        return 'border-green-500/20 bg-green-500/5'
      case 'negative':
        return 'border-red-500/20 bg-red-500/5'
      default:
        return 'border-border bg-surface'
    }
  }

  return (
    <div className={clsx('card border-2', getVariantStyles())}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-semibold text-foreground">{market.title}</h4>
          <p className="text-sm text-muted-foreground">{market.category}</p>
        </div>
        {getSignalIcon()}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">AI Signal</span>
          <span className={clsx('text-sm font-medium', {
            'text-green-500': market.aiSignal === 'BULLISH',
            'text-red-500': market.aiSignal === 'BEARISH',
            'text-yellow-500': market.aiSignal === 'NEUTRAL'
          })}>
            {market.aiSignal}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Confidence</span>
          <span className="text-sm font-medium text-foreground">{market.confidence}%</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">24h Volume</span>
          <span className="text-sm font-medium text-foreground">
            ${(market.volume24h / 1000000).toFixed(1)}M
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Volatility</span>
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">{market.volatility}%</span>
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <p className="text-sm text-muted-foreground mb-2">AI Prediction:</p>
          <p className="text-sm text-foreground">{market.prediction}</p>
        </div>

        <div className="space-y-2">
          {market.positions.map((position, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{position.option}</span>
              <div className="flex items-center space-x-2">
                <span className="font-medium text-foreground">${position.price}</span>
                <span className={clsx('text-xs', {
                  'text-green-500': position.change >= 0,
                  'text-red-500': position.change < 0
                })}>
                  {position.change >= 0 ? '+' : ''}{position.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}