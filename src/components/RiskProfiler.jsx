import React, { useState } from 'react'
import { Shield, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import { useUserStore } from '../stores/userStore'

const riskQuestions = [
  {
    id: 'experience',
    question: 'How much experience do you have with prediction markets?',
    options: [
      { value: 'beginner', label: 'Beginner - Less than 6 months', risk: 1 },
      { value: 'intermediate', label: 'Intermediate - 6 months to 2 years', risk: 2 },
      { value: 'experienced', label: 'Experienced - 2+ years', risk: 3 }
    ]
  },
  {
    id: 'investment_percentage',
    question: 'What percentage of your investment portfolio would you allocate to prediction markets?',
    options: [
      { value: 'conservative', label: 'Less than 5% - Very conservative', risk: 1 },
      { value: 'moderate', label: '5-15% - Moderate allocation', risk: 2 },
      { value: 'aggressive', label: '15%+ - Aggressive allocation', risk: 3 }
    ]
  },
  {
    id: 'loss_tolerance',
    question: 'How would you react to a 20% loss in your prediction market portfolio?',
    options: [
      { value: 'exit', label: 'Exit immediately to prevent further losses', risk: 1 },
      { value: 'reduce', label: 'Reduce position size and reassess strategy', risk: 2 },
      { value: 'hold', label: 'Hold or increase position if fundamentals remain strong', risk: 3 }
    ]
  },
  {
    id: 'time_horizon',
    question: 'What is your typical investment time horizon for prediction markets?',
    options: [
      { value: 'short', label: 'Short-term - Days to weeks', risk: 2 },
      { value: 'medium', label: 'Medium-term - Weeks to months', risk: 2 },
      { value: 'long', label: 'Long-term - Months to years', risk: 1 }
    ]
  },
  {
    id: 'volatility_comfort',
    question: 'How comfortable are you with high volatility investments?',
    options: [
      { value: 'uncomfortable', label: 'Very uncomfortable - Prefer stable returns', risk: 1 },
      { value: 'somewhat', label: 'Somewhat comfortable - Can handle moderate swings', risk: 2 },
      { value: 'comfortable', label: 'Very comfortable - Volatility creates opportunity', risk: 3 }
    ]
  }
]

export function RiskProfiler() {
  const { user, updateRiskProfile } = useUserStore()
  const [answers, setAnswers] = useState(user?.riskProfile?.answers || {})
  const [isComplete, setIsComplete] = useState(false)

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  const calculateRiskProfile = () => {
    const totalQuestions = riskQuestions.length
    const answeredQuestions = Object.keys(answers).length
    
    if (answeredQuestions < totalQuestions) {
      return null
    }

    const totalRiskScore = Object.entries(answers).reduce((sum, [questionId, answer]) => {
      const question = riskQuestions.find(q => q.id === questionId)
      const option = question?.options.find(opt => opt.value === answer)
      return sum + (option?.risk || 0)
    }, 0)

    const averageRisk = totalRiskScore / totalQuestions
    
    let tolerance, description, recommendations
    
    if (averageRisk <= 1.5) {
      tolerance = 'Low'
      description = 'Conservative investor who prioritizes capital preservation over high returns'
      recommendations = [
        'Focus on lower volatility markets',
        'Use smaller position sizes',
        'Implement strict stop-loss orders',
        'Diversify across multiple uncorrelated markets'
      ]
    } else if (averageRisk <= 2.5) {
      tolerance = 'Medium'
      description = 'Balanced investor comfortable with moderate risk for reasonable returns'
      recommendations = [
        'Balance between growth and stability',
        'Use moderate position sizing',
        'Implement dynamic hedging strategies',
        'Monitor portfolio correlation regularly'
      ]
    } else {
      tolerance = 'High'
      description = 'Aggressive investor willing to accept high risk for potentially high returns'
      recommendations = [
        'Can handle higher volatility positions',
        'Use larger position sizes cautiously',
        'Implement sophisticated hedging strategies',
        'Focus on high-conviction trades'
      ]
    }

    return {
      tolerance,
      score: averageRisk,
      description,
      recommendations,
      answers
    }
  }

  const handleSubmit = () => {
    const profile = calculateRiskProfile()
    if (profile) {
      updateRiskProfile(profile)
      setIsComplete(true)
    }
  }

  const riskProfile = calculateRiskProfile()
  const canSubmit = Object.keys(answers).length === riskQuestions.length

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Risk Profile Assessment</h2>
        <div className="text-sm text-muted-foreground">
          {Object.keys(answers).length} / {riskQuestions.length} questions answered
        </div>
      </div>

      {isComplete && riskProfile && (
        <div className="card border-2 border-green-500/20 bg-green-500/5">
          <div className="flex items-center space-x-3 mb-6">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">Profile Updated Successfully</h3>
              <p className="text-sm text-muted-foreground">
                Your AI strategies will now be tailored to your risk tolerance
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Current Risk Profile Display */}
      {user?.riskProfile && (
        <div className="card">
          <h3 className="text-lg font-semibold text-foreground mb-6">Current Risk Profile</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div className="text-xl font-bold text-foreground">
                {user.riskProfile.tolerance}
              </div>
              <div className="text-sm text-muted-foreground">Risk Tolerance</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-accent/20 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-accent" />
              </div>
              <div className="text-xl font-bold text-foreground">
                {user.riskProfile.score.toFixed(1)}/3.0
              </div>
              <div className="text-sm text-muted-foreground">Risk Score</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-yellow-500/20 flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-yellow-500" />
              </div>
              <div className="text-xl font-bold text-foreground">Enabled</div>
              <div className="text-sm text-muted-foreground">AI Optimization</div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-foreground mb-2">Profile Description</h4>
              <p className="text-sm text-muted-foreground">{user.riskProfile.description}</p>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-2">Tailored Recommendations</h4>
              <ul className="space-y-2">
                {user.riskProfile.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Risk Assessment Questions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-foreground mb-6">
          {user?.riskProfile ? 'Update Risk Assessment' : 'Complete Risk Assessment'}
        </h3>
        
        <div className="space-y-8">
          {riskQuestions.map((question, index) => (
            <div key={question.id}>
              <h4 className="font-medium text-foreground mb-4">
                {index + 1}. {question.question}
              </h4>
              
              <div className="space-y-3">
                {question.options.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-border/60 cursor-pointer transition-colors"
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option.value}
                      checked={answers[question.id] === option.value}
                      onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                      className="w-4 h-4 text-primary"
                    />
                    <span className="text-sm text-foreground">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {canSubmit && (
          <div className="mt-8 pt-6 border-t border-border">
            <button
              onClick={handleSubmit}
              className="btn btn-primary flex items-center space-x-2"
            >
              <Shield className="w-4 h-4" />
              <span>Update Risk Profile</span>
            </button>
          </div>
        )}
      </div>

      {/* Risk Profile Preview */}
      {riskProfile && canSubmit && !isComplete && (
        <div className="card">
          <h3 className="text-lg font-semibold text-foreground mb-6">Profile Preview</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-2xl font-bold text-foreground mb-2">
                {riskProfile.tolerance} Risk
              </div>
              <p className="text-sm text-muted-foreground">{riskProfile.description}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-foreground mb-3">Key Recommendations</h4>
              <ul className="space-y-1">
                {riskProfile.recommendations.slice(0, 3).map((rec, index) => (
                  <li key={index} className="text-sm text-muted-foreground">
                    • {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}