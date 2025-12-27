import React from 'react'

interface ScoreProps {
  value: number
  maxValue?: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

export const Score: React.FC<ScoreProps> = ({ value, maxValue = 100, size = 'md', showLabel = true }) => {
  const percentage = (value / maxValue) * 100

  const getColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-amber-600'
    return 'text-red-600'
  }

  const getCircleColor = (score: number) => {
    if (score >= 80) return 'stroke-green-600'
    if (score >= 60) return 'stroke-amber-600'
    return 'stroke-red-600'
  }

  const sizeMap: Record<string, { circle: number; text: string }> = {
    sm: { circle: 60, text: 'text-lg' },
    md: { circle: 80, text: 'text-2xl' },
    lg: { circle: 120, text: 'text-4xl' },
  }

  const { circle, text } = sizeMap[size]
  const radius = (circle - 8) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: circle, height: circle }}>
        <svg width={circle} height={circle} className="absolute transform -rotate-90">
          <circle
            cx={circle / 2}
            cy={circle / 2}
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="4"
          />
          <circle
            cx={circle / 2}
            cy={circle / 2}
            r={radius}
            fill="none"
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`${getCircleColor(value)} transition-all`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`${text} font-bold ${getColor(value)}`}>{value}</span>
        </div>
      </div>
      {showLabel && <p className="mt-2 text-sm text-slate-600">/ {maxValue}</p>}
    </div>
  )
}
