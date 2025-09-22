import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Shield, TrendingUp, AlertTriangle, CheckCircle, User, Settings } from 'lucide-react'

const RiskProfiler = () => {
  const { user, setUser } = useApp()
  const [currentStep, setCurrentStep] = useState(0)
  const [responses, setResponses] = useState({})
  const [isUpdating, setIsUpdating] = useState(false)

  const questions = [
    {
      id: 'experience',
      question: 'How much experience do you have with prediction markets?',
      options: [
        { value: 'beginner', label: 'Beginner (Less than 1 year)', risk: 1 },
        { value: 'intermediate', label: 'Intermediate (1-3 years)', risk: 2 },
        { value: 'advanced', label: 'Advanced (3+ years)', risk: 3 }
      ]
    },
    {
      id: 'capital',
      question: 'What percentage of your portfolio are you comfortable allocating to prediction markets?',
      options: [
        { value: 'low', label: 'Less than 10%', risk: 1 },
        { value: 'medium', label: '10-25%', risk: 2 },
        { value: 'high', label: 'More than 25%', risk: 3 }
      ]
    },
    {
      id: 'volatility',
      question: 'How do you react to significant portfolio losses?',
      options: [
        { value: 'conservative', label: 'I would immediately reduce my positions', risk: 1 },
        { value: 'moderate', label: 'I would review and adjust my strategy', risk: 2 },
        { value: 'aggressive', label: 'I would hold and potentially increase positions', risk: 3 }
      ]
    },
    {
      id: 'timeframe',
      question: 'What is your typical investment timeframe?',
      options: [
        { value: 'short', label: 'Short-term (Days to weeks)', risk: 2 },
        { value: 'medium', label: 'Medium-term (Weeks to months)', risk: 2 },
        { value: 'long', label: 'Long-term (Months to years)', risk: 1 }
      ]
    }
  ]

  const handleResponse = (questionId, option) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: option
    }))
  }

  const calculateRiskProfile = () => {
    const totalRisk = Object.values(responses).reduce((sum, response) => sum + response.risk, 0)
    const avgRisk = totalRisk / questions.length

    if (avgRisk <= 1.5) return 'conservative'
    if (avgRisk <= 2.5) return 'moderate'
    return 'aggressive'
  }

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      updateRiskProfile()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateRiskProfile = async () => {
    setIsUpdating(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newRiskProfile = calculateRiskProfile()
    setUser(prev => ({
      ...prev,
      riskProfile: newRiskProfile
    }))
    
    setIsUpdating(false)
    setCurrentStep(questions.length) // Show results
  }

  const getRiskProfileColor = (profile) => {
    switch (profile) {
      case 'conservative':
        return 'text-blue-400 bg-blue-900/20'
      case 'moderate':
        return 'text-yellow-400 bg-yellow-900/20'
      case 'aggressive':
        return 'text-red-400 bg-red-900/20'
      default:
        return 'text-gray-400 bg-gray-900/20'
    }
  }

  const getRiskProfileDescription = (profile) => {
    switch (profile) {
      case 'conservative':
        return 'You prefer stable, low-risk strategies with predictable returns. Your hedging strategies will focus on capital preservation.'
      case 'moderate':
        return 'You balance risk and reward, accepting moderate volatility for potentially higher returns. Your strategies will be well-balanced.'
      case 'aggressive':
        return 'You are comfortable with high volatility and risk for potentially higher returns. Your strategies will be more dynamic and opportunistic.'
      default:
        return ''
    }
  }

  if (currentStep >= questions.length) {
    // Results page
    const riskProfile = user.riskProfile
    
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-text-primary">
            Risk Profile Complete
          </h1>
          <p className="text-xl text-text-muted max-w-3xl mx-auto">
            Your personalized risk profile has been updated and will be used to tailor your hedging strategies.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Your Risk Profile
            </h2>
            
            <div className={`inline-block px-6 py-3 rounded-full text-lg font-semibold mb-6 ${getRiskProfileColor(riskProfile)}`}>
              {riskProfile.toUpperCase()}
            </div>
            
            <p className="text-text-muted text-lg mb-8">
              {getRiskProfileDescription(riskProfile)}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <Shield className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h4 className="font-semibold text-text-primary mb-1">Risk Management</h4>
                <p className="text-text-muted text-sm">
                  {riskProfile === 'conservative' ? 'High' : riskProfile === 'moderate' ? 'Balanced' : 'Flexible'}
                </p>
              </div>
              
              <div className="text-center">
                <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-semibold text-text-primary mb-1">Return Target</h4>
                <p className="text-text-muted text-sm">
                  {riskProfile === 'conservative' ? 'Stable' : riskProfile === 'moderate' ? 'Moderate' : 'High'}
                </p>
              </div>
              
              <div className="text-center">
                <AlertTriangle className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <h4 className="font-semibold text-text-primary mb-1">Volatility</h4>
                <p className="text-text-muted text-sm">
                  {riskProfile === 'conservative' ? 'Low' : riskProfile === 'moderate' ? 'Medium' : 'High'}
                </p>
              </div>
            </div>
            
            <button
              onClick={() => {
                setCurrentStep(0)
                setResponses({})
              }}
              className="btn-primary"
            >
              Retake Assessment
            </button>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentStep]
  const isAnswered = responses[question.id]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-text-primary">
          Risk Profile Assessment
        </h1>
        <p className="text-xl text-text-muted max-w-3xl mx-auto">
          Help us understand your risk tolerance to create personalized hedging strategies tailored to your preferences.
        </p>
      </div>

      {/* Current Profile */}
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <User className="w-6 h-6 text-accent" />
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Current Profile</h3>
              <p className="text-text-muted">
                Risk Level: <span className={`font-medium ${getRiskProfileColor(user.riskProfile).split(' ')[0]}`}>
                  {user.riskProfile.charAt(0).toUpperCase() + user.riskProfile.slice(1)}
                </span>
              </p>
            </div>
          </div>
          <Settings className="w-6 h-6 text-text-muted" />
        </div>
      </div>

      {/* Progress */}
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <span className="text-text-muted text-sm">
            Question {currentStep + 1} of {questions.length}
          </span>
          <span className="text-text-muted text-sm">
            {Math.round(((currentStep + 1) / questions.length) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="max-w-2xl mx-auto">
        <div className="card p-8">
          <h2 className="text-2xl font-semibold text-text-primary mb-8">
            {question.question}
          </h2>
          
          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleResponse(question.id, option)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  isAnswered?.value === option.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-gray-600 bg-surface text-text-primary hover:border-gray-500'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          
          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-md font-medium transition-colors"
            >
              Previous
            </button>
            
            <button
              onClick={handleNext}
              disabled={!isAnswered || isUpdating}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isUpdating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <span>{currentStep === questions.length - 1 ? 'Complete Assessment' : 'Next'}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RiskProfiler