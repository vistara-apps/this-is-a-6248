import React, { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { Dashboard } from './components/Dashboard'
import { StrategyConfigurator } from './components/StrategyConfigurator'
import { PortfolioManager } from './components/PortfolioManager'
import { RiskProfiler } from './components/RiskProfiler'
import { OnboardingFlow } from './components/OnboardingFlow'
import { useUserStore } from './stores/userStore'
import { usePortfolioStore } from './stores/portfolioStore'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const { user, isOnboarded } = useUserStore()
  const { initializePortfolio } = usePortfolioStore()

  useEffect(() => {
    if (user && !isOnboarded) {
      // Initialize portfolio when user completes onboarding
      initializePortfolio(user.userId)
    }
  }, [user, isOnboarded, initializePortfolio])

  if (!isOnboarded) {
    return <OnboardingFlow />
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'strategies':
        return <StrategyConfigurator />
      case 'portfolio':
        return <PortfolioManager />
      case 'risk':
        return <RiskProfiler />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container max-w-6xl mx-auto px-6 py-8">
        {renderContent()}
      </main>
    </div>
  )
}

export default App