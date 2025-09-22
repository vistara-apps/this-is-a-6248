import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user_123',
    email: 'trader@example.com',
    subscriptionTier: 'basic',
    riskProfile: 'moderate',
    createdAt: new Date().toISOString()
  })

  const [strategies, setStrategies] = useState([
    {
      strategyId: 'strategy_1',
      userId: 'user_123',
      market: 'Presidential Election 2024',
      parameters: { riskTolerance: 0.3, maxPosition: 1000 },
      performanceMetrics: { totalReturn: 0.15, sharpeRatio: 1.2, maxDrawdown: 0.08 },
      createdAt: new Date().toISOString(),
      status: 'active'
    },
    {
      strategyId: 'strategy_2',
      userId: 'user_123',
      market: 'Tech Stock Predictions',
      parameters: { riskTolerance: 0.5, maxPosition: 2000 },
      performanceMetrics: { totalReturn: 0.22, sharpeRatio: 1.5, maxDrawdown: 0.12 },
      createdAt: new Date().toISOString(),
      status: 'active'
    }
  ])

  const [portfolios, setPortfolios] = useState([
    {
      portfolioId: 'portfolio_1',
      userId: 'user_123',
      market: 'Presidential Election 2024',
      holdings: [
        { asset: 'Biden Win', quantity: 100, value: 4500 },
        { asset: 'Trump Win', quantity: 75, value: 3200 }
      ],
      totalValue: 7700,
      lastRebalanced: new Date().toISOString()
    }
  ])

  const [marketData, setMarketData] = useState([
    {
      market: 'Presidential Election 2024',
      price: 0.52,
      change: 0.03,
      volume: 145000,
      prediction: 'bullish',
      confidence: 0.78
    },
    {
      market: 'Tech Stock Predictions',
      price: 0.68,
      change: -0.02,
      volume: 89000,
      prediction: 'bearish',
      confidence: 0.65
    },
    {
      market: 'Climate Change Targets',
      price: 0.34,
      change: 0.01,
      volume: 67000,
      prediction: 'neutral',
      confidence: 0.45
    }
  ])

  const [notifications, setNotifications] = useState([
    {
      id: 'notif_1',
      type: 'info',
      message: 'Portfolio rebalanced successfully',
      timestamp: new Date().toISOString()
    },
    {
      id: 'notif_2',
      type: 'warning',
      message: 'Market volatility detected in Tech Stock Predictions',
      timestamp: new Date().toISOString()
    }
  ])

  // Mock AI services
  const generateStrategy = async (marketData, riskProfile) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const newStrategy = {
      strategyId: `strategy_${Date.now()}`,
      userId: user.userId,
      market: marketData.market,
      parameters: {
        riskTolerance: riskProfile === 'conservative' ? 0.2 : riskProfile === 'aggressive' ? 0.8 : 0.5,
        maxPosition: riskProfile === 'conservative' ? 500 : riskProfile === 'aggressive' ? 5000 : 2000
      },
      performanceMetrics: {
        totalReturn: Math.random() * 0.3,
        sharpeRatio: 0.5 + Math.random() * 2,
        maxDrawdown: Math.random() * 0.2
      },
      createdAt: new Date().toISOString(),
      status: 'active'
    }
    
    setStrategies(prev => [...prev, newStrategy])
    return newStrategy
  }

  const executeHedge = async (portfolioId, hedgeParameters) => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Update portfolio with new hedge
    setPortfolios(prev => prev.map(portfolio => 
      portfolio.portfolioId === portfolioId
        ? { ...portfolio, lastRebalanced: new Date().toISOString() }
        : portfolio
    ))
    
    return { success: true, message: 'Hedge executed successfully' }
  }

  const generatePrediction = async (market) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const predictions = ['bullish', 'bearish', 'neutral']
    const prediction = predictions[Math.floor(Math.random() * predictions.length)]
    const confidence = 0.3 + Math.random() * 0.7
    
    return { market, prediction, confidence, timestamp: new Date().toISOString() }
  }

  const value = {
    user,
    setUser,
    strategies,
    setStrategies,
    portfolios,
    setPortfolios,
    marketData,
    setMarketData,
    notifications,
    setNotifications,
    generateStrategy,
    executeHedge,
    generatePrediction
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}