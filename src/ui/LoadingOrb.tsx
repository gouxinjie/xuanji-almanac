import { useEffect, useState } from 'react'

export interface LoadingOrbProps {
  size?: number
  label?: string
  showProgress?: boolean
  progress?: number
  className?: string
}

const STAGES = ['观测星象', '推算历法', '排布节气', '构筑星盘']

export function LoadingOrb({
  size = 112,
  label,
  showProgress = true,
  progress,
  className = '',
}: LoadingOrbProps) {
  const [auto, setAuto] = useState(0)
  const [stage, setStage] = useState(0)

  useEffect(() => {
    if (progress !== undefined) return
    const timer = setInterval(() => {
      setAuto((p) => Math.min(92, p + Math.random() * 14 + 4))
      setStage((s) => (s + 1) % STAGES.length)
    }, 520)
    return () => clearInterval(timer)
  }, [progress])

  const pct = Math.round(progress !== undefined ? progress : auto)
  const caption = label ?? (progress !== undefined ? '正在加载' : STAGES[stage])

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full animate-[spin_8s_linear_infinite]" fill="none">
          <circle cx="60" cy="60" r="54" stroke="rgba(232,200,119,.18)" strokeWidth="1" />
          <circle cx="60" cy="60" r="54" stroke="#e8c877" strokeWidth="1.5" strokeDasharray="6 340" strokeLinecap="round" />
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2
            const long = i % 6 === 0
            return (
              <line
                key={i}
                x1={60 + Math.cos(a) * 54}
                y1={60 + Math.sin(a) * 54}
                x2={60 + Math.cos(a) * (long ? 46 : 50)}
                y2={60 + Math.sin(a) * (long ? 46 : 50)}
                stroke={long ? 'rgba(232,200,119,.7)' : 'rgba(232,200,119,.3)'}
                strokeWidth={long ? 1.4 : 0.8}
              />
            )
          })}
        </svg>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full animate-[spin_6s_linear_infinite_reverse]" fill="none">
          <ellipse cx="60" cy="60" rx="54" ry="20" stroke="rgba(111,179,160,.35)" strokeWidth="1" />
          <ellipse cx="60" cy="60" rx="20" ry="54" stroke="rgba(111,179,160,.22)" strokeWidth="1" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_18px_#e8c877] animate-pulse" />
        </div>
      </div>

      {showProgress && (
        <div className="mt-5 w-32">
          <div className="h-[2px] rounded-full bg-[rgba(232,200,119,.15)] overflow-hidden">
            <div
              className="h-full rounded-full bg-gold transition-[width] duration-500 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between items-center font-calligraphy text-gold/70 text-[10px] tracking-[3px]">
            <span>{caption}</span>
            <span>{pct}%</span>
          </div>
        </div>
      )}
      {!showProgress && caption && (
        <div className="mt-4 font-calligraphy text-gold/70 text-xs tracking-[6px] animate-pulse">{caption}</div>
      )}
    </div>
  )
}
