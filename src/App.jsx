import React, { useState } from 'react'
import DashboardLayout from './components/DashboardLayout'
import StrategyConfigurator from './components/StrategyConfigurator'
import PortfolioManager from './components/PortfolioManager'
import MarketInsights from './components/MarketInsights'
import RiskProfiler from './components/RiskProfiler'
import { AppProvider } from './context/AppContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardLayout />
      case 'strategies':
        return <StrategyConfigurator />
      case 'portfolio':
        return <PortfolioManager />
      case 'insights':
        return <MarketInsights />
      case 'profile':
        return <RiskProfiler />
      default:
        return <DashboardLayout />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <nav className="border-b border-gray-800 bg-surface">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="text-xl font-bold text-text-primary">HedgeFlow AI</span>
              </div>
              
              <div className="hidden md:flex items-center space-x-6">
                {[
                  { id: 'dashboard', label: 'Dashboard' },
                  { id: 'strategies', label: 'Strategies' },
                  { id: 'portfolio', label: 'Portfolio' },
                  { id: 'insights', label: 'Insights' },
                  { id: 'profile', label: 'Profile' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text-muted hover:text-text-primary hover:bg-gray-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button className="btn-accent">
                Upgrade to Pro
              </button>
            </div>
          </div>
          
          {/* Mobile Navigation */}
          <div className="md:hidden px-6 pb-3">
            <div className="flex space-x-4 overflow-x-auto">
              {[
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'strategies', label: 'Strategies' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'insights', label: 'Insights' },
                { id: 'profile', label: 'Profile' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-muted hover:text-text-primary hover:bg-gray-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 py-8">
          {renderContent()}
        </main>
      </div>
    </AppProvider>
  )
}

export default App