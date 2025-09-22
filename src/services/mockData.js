export const generateMockPortfolioData = (userId) => ({
  portfolioId: `portfolio_${userId}_${Date.now()}`,
  userId,
  totalValue: 15750.50,
  holdings: [
    {
      market: 'Election 2024 - Winner',
      position: 'Long Biden',
      quantity: 100,
      avgPrice: 0.52,
      currentPrice: 0.48,
      value: 4800,
      pnl: -400,
      pnlPercent: -7.69
    },
    {
      market: 'AI Regulation Bill 2024',
      position: 'Short Passage',
      quantity: 200,
      avgPrice: 0.65,
      currentPrice: 0.71,
      value: 14200,
      pnl: -1200,
      pnlPercent: -7.79
    },
    {
      market: 'Fed Rate Cut Q2 2024',
      position: 'Long Rate Cut',
      quantity: 50,
      avgPrice: 0.35,
      currentPrice: 0.42,
      value: 2100,
      pnl: 350,
      pnlPercent: 20.0
    }
  ],
  lastRebalanced: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  performance: {
    daily: -2.1,
    weekly: 5.3,
    monthly: -8.2,
    total: 12.4
  }
})

export const generateMockTrades = (portfolioId) => [
  {
    tradeId: 'trade_001',
    portfolioId,
    market: 'Election 2024 - Winner',
    type: 'BUY',
    quantity: 50,
    price: 0.51,
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    reason: 'AI Strategy Rebalance'
  },
  {
    tradeId: 'trade_002',
    portfolioId,
    market: 'Fed Rate Cut Q2 2024',
    type: 'SELL',
    quantity: 25,
    price: 0.41,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    reason: 'Risk Management'
  },
  {
    tradeId: 'trade_003',
    portfolioId,
    market: 'AI Regulation Bill 2024',
    type: 'BUY',
    quantity: 100,
    price: 0.67,
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    reason: 'New Strategy Position'
  }
]

export const generateMockMarketData = () => [
  {
    id: 'election_2024',
    title: 'Election 2024 - Presidential Winner',
    category: 'Politics',
    volume24h: 1250000,
    volatility: 15.2,
    aiSignal: 'BEARISH',
    confidence: 78,
    prediction: 'Price likely to decrease 5-8% in next 24h',
    positions: [
      { option: 'Biden', price: 0.48, change: -0.04 },
      { option: 'Trump', price: 0.52, change: 0.04 }
    ]
  },
  {
    id: 'ai_regulation',
    title: 'AI Regulation Bill Passage 2024',
    category: 'Technology',
    volume24h: 850000,
    volatility: 22.1,
    aiSignal: 'BULLISH',
    confidence: 85,
    prediction: 'High probability of bill passage, expect 10-15% price increase',
    positions: [
      { option: 'Passes', price: 0.71, change: 0.06 },
      { option: 'Fails', price: 0.29, change: -0.06 }
    ]
  },
  {
    id: 'fed_rates',
    title: 'Fed Rate Cut Q2 2024',
    category: 'Economics',
    volume24h: 2100000,
    volatility: 18.7,
    aiSignal: 'NEUTRAL',
    confidence: 62,
    prediction: 'Mixed signals, sideways movement expected',
    positions: [
      { option: 'Rate Cut', price: 0.42, change: 0.02 },
      { option: 'No Cut', price: 0.58, change: -0.02 }
    ]
  }
]

export const generateMockStrategies = () => [
  {
    strategyId: 'strategy_001',
    name: 'Momentum Hedge',
    type: 'AI-Generated',
    market: 'Election 2024',
    riskLevel: 'Medium',
    expectedReturn: 12.5,
    maxDrawdown: -5.2,
    description: 'AI-powered momentum strategy with automatic hedging triggers',
    parameters: {
      entryThreshold: 0.15,
      exitThreshold: 0.05,
      hedgeRatio: 0.3,
      riskTolerance: 'Medium'
    },
    performance: {
      totalReturn: 8.3,
      sharpeRatio: 1.42,
      winRate: 67,
      avgHoldTime: '2.3 days'
    },
    status: 'Active',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    strategyId: 'strategy_002',
    name: 'Volatility Arbitrage',
    type: 'AI-Generated',
    market: 'AI Regulation',
    riskLevel: 'High',
    expectedReturn: 18.7,
    maxDrawdown: -8.9,
    description: 'Exploits volatility patterns using machine learning predictions',
    parameters: {
      entryThreshold: 0.20,
      exitThreshold: 0.08,
      hedgeRatio: 0.5,
      riskTolerance: 'High'
    },
    performance: {
      totalReturn: 15.2,
      sharpeRatio: 1.67,
      winRate: 72,
      avgHoldTime: '1.8 days'
    },
    status: 'Active',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
  }
]