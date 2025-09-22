import React, { useState } from 'react'
import { Brain, TrendingUp, Shield, ArrowRight, CheckCircle } from 'lucide-react'
import { useUserStore } from '../stores/userStore'

export function OnboardingFlow() {
  const [step, setStep] = useState(1)
  const [userData, setUserData] = useState({
    email: '',
    subscriptionTier: 'basic',
    markets: [],
    riskTolerance: 'Medium'
  })
  const { completeOnboarding } = useUserStore()

  const markets = [
    'Election 2024 - Presidential Winner',
    'AI Regulation Bill 2024',
    'Federal Reserve Rate Decisions',
    'Climate Policy Implementation',
    'Cryptocurrency Regulation',
    'Economic Recession Probability'
  ]

  const subscriptionPlans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$19/mo',
      features: [
        'AI strategy generation',
        'Basic hedging automation',
        'Market insights dashboard',
        'Email notifications'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$49/mo',
      features: [
        'Advanced AI strategies',
        'Full hedging automation',
        'Real-time alerts',
        'Advanced analytics',
        'Custom risk parameters',
        'Priority support'
      ]
    }
  ]

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    }
  }

  const handleComplete = () => {
    const userId = `user_${Date.now()}`
    completeOnboarding({
      userId,
      email: userData.email,
      subscriptionTier: userData.subscriptionTier,
      preferences: {
        markets: userData.markets,
        riskTolerance: userData.riskTolerance
      },
      createdAt: new Date().toISOString()
    })
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return userData.email.includes('@')
      case 2:
        return userData.subscriptionTier
      case 3:
        return userData.markets.length > 0
      case 4:
        return userData.riskTolerance
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">HedgeFlow AI</h1>
          </div>
          <p className="text-muted-foreground">
            Automate your prediction market hedging with AI
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          {[1, 2, 3, 4].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                stepNum <= step 
                  ? 'bg-primary text-white' 
                  : 'bg-surface border border-border text-muted-foreground'
              }`}>
                {stepNum < step ? <CheckCircle className="w-4 h-4" /> : stepNum}
              </div>
              {stepNum < 4 && (
                <div className={`w-8 h-1 mx-2 ${
                  stepNum < step ? 'bg-primary' : 'bg-border'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="card">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-6">Welcome to HedgeFlow AI</h2>
              <p className="text-muted-foreground mb-6">
                Let's get you set up with AI-powered prediction market hedging. First, we'll need your email address.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full p-3 bg-background border border-border rounded-md text-foreground"
                    value={userData.email}
                    onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-6">Choose Your Plan</h2>
              <p className="text-muted-foreground mb-6">
                Select the plan that best fits your trading needs. You can upgrade or downgrade anytime.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subscriptionPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`p-6 rounded-lg border-2 cursor-pointer transition-colors ${
                      userData.subscriptionTier === plan.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-border/60'
                    }`}
                    onClick={() => setUserData(prev => ({ ...prev, subscriptionTier: plan.id }))}
                  >
                    <div className="text-center mb-4">
                      <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                      <div className="text-2xl font-bold text-accent">{plan.price}</div>
                    </div>
                    
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-6">Select Your Markets</h2>
              <p className="text-muted-foreground mb-6">
                Choose the prediction markets you're interested in. Our AI will focus on these markets for your strategies.
              </p>
              
              <div className="grid grid-cols-1 gap-3">
                {markets.map((market) => (
                  <label
                    key={market}
                    className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-border/60 cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={userData.markets.includes(market)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setUserData(prev => ({ 
                            ...prev, 
                            markets: [...prev.markets, market] 
                          }))
                        } else {
                          setUserData(prev => ({ 
                            ...prev, 
                            markets: prev.markets.filter(m => m !== market) 
                          }))
                        }
                      }}
                      className="w-4 h-4 text-primary"
                    />
                    <span className="text-sm text-foreground">{market}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-6">Risk Tolerance</h2>
              <p className="text-muted-foreground mb-6">
                Tell us about your risk tolerance so we can generate appropriate AI strategies for you.
              </p>
              
              <div className="space-y-4">
                {[
                  {
                    value: 'Low',
                    title: 'Conservative',
                    description: 'Prioritize capital preservation with lower potential returns',
                    icon: Shield
                  },
                  {
                    value: 'Medium',
                    title: 'Balanced',
                    description: 'Balance risk and reward for steady growth',
                    icon: TrendingUp
                  },
                  {
                    value: 'High',
                    title: 'Aggressive',
                    description: 'Accept higher risk for potentially higher returns',
                    icon: Brain
                  }
                ].map((option) => {
                  const Icon = option.icon
                  return (
                    <div
                      key={option.value}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                        userData.riskTolerance === option.value
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-border/60'
                      }`}
                      onClick={() => setUserData(prev => ({ ...prev, riskTolerance: option.value }))}
                    >
                      <div className="flex items-center space-x-4">
                        <Icon className="w-8 h-8 text-primary" />
                        <div>
                          <h3 className="font-medium text-foreground">{option.title}</h3>
                          <p className="text-sm text-muted-foreground">{option.description}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
            <div className="text-sm text-muted-foreground">
              Step {step} of 4
            </div>
            
            <div className="flex space-x-4">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="btn btn-secondary"
                >
                  Back
                </button>
              )}
              
              {step < 4 ? (
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="btn btn-primary flex items-center space-x-2"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleComplete}
                  disabled={!canProceed()}
                  className="btn btn-accent flex items-center space-x-2"
                >
                  <Brain className="w-4 h-4" />
                  <span>Start Trading</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}