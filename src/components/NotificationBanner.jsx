import React from 'react'
import { Info, AlertTriangle, X } from 'lucide-react'
import clsx from 'clsx'

export function NotificationBanner({ type, message, onDismiss }) {
  const getIcon = () => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />
      case 'error':
        return <AlertTriangle className="w-5 h-5" />
      default:
        return <Info className="w-5 h-5" />
    }
  }

  const getStyles = () => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-200'
      case 'error':
        return 'bg-red-500/10 border-red-500/20 text-red-200'
      default:
        return 'bg-blue-500/10 border-blue-500/20 text-blue-200'
    }
  }

  return (
    <div className={clsx('flex items-center justify-between p-4 rounded-lg border', getStyles())}>
      <div className="flex items-center space-x-3">
        {getIcon()}
        <p className="text-sm">{message}</p>
      </div>
      <button
        onClick={onDismiss}
        className="p-1 hover:bg-white/10 rounded transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}