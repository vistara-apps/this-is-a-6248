import { create } from 'zustand'
import { generateMockPortfolioData, generateMockTrades } from '../services/mockData'

export const usePortfolioStore = create((set, get) => ({
  portfolio: null,
  trades: [],
  strategies: [],
  isLoading: false,

  initializePortfolio: (userId) => {
    set({ isLoading: true })
    // Simulate API delay
    setTimeout(() => {
      const mockPortfolio = generateMockPortfolioData(userId)
      const mockTrades = generateMockTrades(mockPortfolio.portfolioId)
      set({
        portfolio: mockPortfolio,
        trades: mockTrades,
        isLoading: false
      })
    }, 1000)
  },

  addTrade: (trade) => set((state) => ({
    trades: [...state.trades, { ...trade, tradeId: Date.now() }]
  })),

  updatePortfolio: (updates) => set((state) => ({
    portfolio: { ...state.portfolio, ...updates }
  })),

  addStrategy: (strategy) => set((state) => ({
    strategies: [...state.strategies, { 
      ...strategy, 
      strategyId: Date.now(),
      createdAt: new Date().toISOString()
    }]
  })),

  updateStrategy: (strategyId, updates) => set((state) => ({
    strategies: state.strategies.map(s => 
      s.strategyId === strategyId ? { ...s, ...updates } : s
    )
  })),
}))