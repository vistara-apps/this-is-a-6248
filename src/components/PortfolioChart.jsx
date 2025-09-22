import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const mockChartData = [
  { time: '00:00', value: 15200 },
  { time: '04:00', value: 15450 },
  { time: '08:00', value: 15380 },
  { time: '12:00', value: 15670 },
  { time: '16:00', value: 15520 },
  { time: '20:00', value: 15750 },
]

export function PortfolioChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mockChartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 20%)" />
          <XAxis 
            dataKey="time" 
            stroke="hsl(220, 20%, 60%)"
            fontSize={12}
          />
          <YAxis 
            stroke="hsl(220, 20%, 60%)"
            fontSize={12}
            tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(220, 20%, 15%)',
              border: '1px solid hsl(220, 20%, 20%)',
              borderRadius: '8px',
              color: 'hsl(220, 20%, 90%)'
            }}
            formatter={(value) => [`$${value.toLocaleString()}`, 'Portfolio Value']}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="hsl(220, 80%, 50%)" 
            strokeWidth={2}
            dot={{ fill: 'hsl(220, 80%, 50%)', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}