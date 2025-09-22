import React from 'react'
import { TrendingUp, Shield, Brain, Settings } from 'lucide-react'
import { useUserStore } from '../stores/userStore'

export function Header({ activeTab, onTabChange }) {
  const { user, subscriptionTier } = useUserStore()

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'strategies', label: 'Strategies', icon: Brain },
    { id: 'portfolio', label: 'Portfolio', icon: Shield },
    { id: 'risk', label: 'Risk Profile', icon: Settings },
  ]

  return (
    <header className="border-b border-border bg-surface">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-foreground">HedgeFlow AI</h1>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-muted-foreground hover:text-foreground hover:bg-border'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm font-medium text-foreground">
                {user?.email || 'user@example.com'}
              </div>
              <div className="text-xs text-muted-foreground capitalize">
                {subscriptionTier} Plan
              </div>
            </div>
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user?.email?.[0]?.toUpperCase() || 'U'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}