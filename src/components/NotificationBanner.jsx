import React, { useState } from 'react'
import { Info, AlertTriangle, AlertCircle, X, CheckCircle } from 'lucide-react'

const NotificationBanner = ({ variant = 'info', message, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(true)

  const getVariantStyles = () => {
    switch (variant) {
      case 'warning':
        return {
          bg: 'bg-yellow-900/20 border-yellow-500/30',
          icon: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
          text: 'text-yellow-100'
        }
      case 'error':
        return {
          bg: 'bg-red-900/20 border-red-500/30',
          icon: <AlertCircle className="w-5 h-5 text-red-400" />,
          text: 'text-red-100'
        }
      case 'success':
        return {
          bg: 'bg-green-900/20 border-green-500/30',
          icon: <CheckCircle className="w-5 h-5 text-green-400" />,
          text: 'text-green-100'
        }
      default:
        return {
          bg: 'bg-blue-900/20 border-blue-500/30',
          icon: <Info className="w-5 h-5 text-blue-400" />,
          text: 'text-blue-100'
        }
    }
  }

  const handleDismiss = () => {
    setIsVisible(false)
    if (onDismiss) onDismiss()
  }

  if (!isVisible) return null

  const styles = getVariantStyles()

  return (
    <div className={`${styles.bg} border rounded-lg p-4 flex items-center justify-between`}>
      <div className="flex items-center space-x-3">
        {styles.icon}
        <p className={`${styles.text} font-medium`}>{message}</p>
      </div>
      <button
        onClick={handleDismiss}
        className="text-gray-400 hover:text-white transition-colors"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  )
}

export default NotificationBanner