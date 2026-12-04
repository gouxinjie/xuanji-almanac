import type { ReactNode } from 'react'

/* ── 品牌徽记：太极 + 罗盘刻度 ───────────────────────────── */
export function Emblem({ size = 40 }: { size?: number }) {
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12
    const long = i % 6 === 0
    const r1 = long ? 19.4 : 20.4
    const r2 = 22
    return (
      <line
        key={i}
        x1={24 + Math.cos(a) * r1}
        y1={24 + Math.sin(a) * r1}
        x2={24 + Math.cos(a) * r2}
        y2={24 + Math.sin(a) * r2}
        stroke="#e9c97c"
        strokeOpacity={long ? 0.6 : 0.28}
        strokeWidth={long ? 0.9 : 0.55}
      />
    )
  })
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="#e9c97c" aria-hidden="true">
      <circle cx="24" cy="24" r="22.4" strokeOpacity="0.4" strokeWidth="0.7" />
      <circle cx="24" cy="24" r="19.2" strokeOpacity="0.22" strokeWidth="0.5" />
      {ticks}
      <circle cx="24" cy="24" r="15.2" strokeOpacity="0.4" strokeWidth="0.6" />
      <circle cx="24" cy="24" r="13" strokeOpacity="0.9" strokeWidth="0.9" />
      <path
        d="M24 11a6.5 6.5 0 0 1 0 13 6.5 6.5 0 0 0 0 13 13 13 0 0 0 0-26z"
        fill="#e9c97c"
        fillOpacity="0.82"
        stroke="none"
      />
      <circle cx="24" cy="17.5" r="2.1" fill="#0a1020" stroke="none" />
      <circle cx="24" cy="30.5" r="2.1" fill="#f3dcae" stroke="none" />
    </svg>
  )
}

/* ── 四角星芒 ────────────────────────────────────────────── */
export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 1.5c.7 5.1 2.4 6.8 7.5 7.5-5.1.7-6.8 2.4-7.5 7.5-.7-5.1-2.4-6.8-7.5-7.5 5.1-.7 6.8-2.4 7.5-7.5zM18.5 15c.35 2.4 1.1 3.15 3.5 3.5-2.4.35-3.15 1.1-3.5 3.5-.35-2.4-1.1-3.15-3.5-3.5 2.4-.35 3.15-1.1 3.5-3.5z" />
    </svg>
  )
}

export function CalendarIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3.5" y="5.5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3.5v4M16 3.5v4" strokeLinecap="round" />
      <path d="M7.5 14.5h2M11 14.5h2M14.5 14.5h2M7.5 17.5h2M11 17.5h2" strokeLinecap="round" />
    </svg>
  )
}

export function ChevronDown({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6.5 9.5 12 15l5.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MoonIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.6 14.8A8.8 8.8 0 0 1 9.2 3.4 8.8 8.8 0 1 0 20.6 14.8z" />
    </svg>
  )
}

export function SunIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
      <path d="M12 2.6v2.4M12 19v2.4M2.6 12H5M19 12h2.4M5.4 5.4l1.7 1.7M16.9 16.9l1.7 1.7M18.6 5.4l-1.7 1.7M7.1 16.9l-1.7 1.7" strokeLinecap="round" />
    </svg>
  )
}

export function ClockIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 7.2V12l3.2 2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ChevronRight({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9.5 6.5 15 12l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ChevronLeft({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14.5 6.5 9 12l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ── 宜忌术语小图标 ──────────────────────────────────────── */
type IconDef = { d: string; dot?: boolean }

const P: Record<string, IconDef> = {
  祭祀: { d: 'M12 3.4v6.2M9 5.8v3.8M15 5.8v3.8M6.4 11.6h11.2l-1 4.5a2.4 2.4 0 0 1-2.3 1.9H9.7a2.4 2.4 0 0 1-2.3-1.9zM8.6 18.2v2.5M15.4 18.2v2.5' },
  祈福: { d: 'M12 20.5V11M9 20.5h6M12 11c-1.9-.6-2.6-2.2-1.4-3.7C11.4 6.5 12 5.2 12 3.6c1.4 1.6 2.4 2.7 2 4.3-.3 1-.9 1.6-2 2' },
  求子: { d: 'M12 20.5c-4.2-2.6-6.3-5.3-6.3-8.3 0-1.9 1.5-3.4 3.4-3.4 1.2 0 2.2.6 2.9 1.6.7-1 1.7-1.6 2.9-1.6 1.9 0 3.4 1.5 3.4 3.4 0 3-2.1 5.7-6.3 8.3z' },
  求嗣: { d: 'M12 7.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2zM8 21v-3.4a4 4 0 0 1 8 0V21' },
  沐浴: { d: 'M12 3.4s5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 5-9 5-9z' },
  出行: { d: 'M20.8 3.2 3.6 10c-.7.3-.6 1.3.1 1.5l5.6 1.6 1.6 5.6c.2.7 1.2.8 1.5.1L20.8 3.2zM11.2 12.1 20.8 3.2' },
  动土: { d: 'M12 3.2v7.4M9.4 10.6h5.2l-.7 5.2h-3.8zM4.5 20.5h15' },
  破土: { d: 'M12 3.2v7.4M9.4 10.6h5.2l-.7 5.2h-3.8zM4.5 20.5h15' },
  修造: { d: 'M14.5 3.5 20.5 9.5 9 21H3v-6z' },
  开市: { d: 'M4 9.5h16l-1 11H5zM4 9.5 6.5 4h11L20 9.5M9 13.5v3M15 13.5v3' },
  交易: { d: 'M20 4H8.5L4 8.5V20h11.5L20 15.5zM8 12h8M8 15.5h5' },
  立券: { d: 'M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 11h6M9.5 14.5h6M9.5 18h3.5' },
  嫁娶: { d: 'M9 15.6a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8zM15 15.6a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8z' },
  纳采: { d: 'M12 20.5c-4.3-3-6.5-5.6-6.5-8.4a3.6 3.6 0 0 1 6.5-2.1 3.6 3.6 0 0 1 6.5 2.1c0 2.8-2.2 5.4-6.5 8.4z' },
  订盟: { d: 'M12 20.5c-4.3-3-6.5-5.6-6.5-8.4a3.6 3.6 0 0 1 6.5-2.1 3.6 3.6 0 0 1 6.5 2.1c0 2.8-2.2 5.4-6.5 8.4z' },
  入宅: { d: 'M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM9.5 21v-5.5h5V21' },
  移徙: { d: 'M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM9.5 21v-5.5h5V21' },
  搬移: { d: 'M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.4v-5.2H9.4V21H5a1 1 0 0 1-1-1z' },
  安床: { d: 'M3 19v-8h18v8M3 11V7M7 11V8.6h5.5V11M3 16h18' },
  开光: { d: 'M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2M12 15.4a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8z' },
  理发: { d: 'M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
  会亲友: { d: 'M9.5 11.4a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 20.5c0-3.2 2.7-5.4 6-5.4s6 2.2 6 5.4M16.5 11.4a2.5 2.5 0 1 0 0-5M21 20.5c0-2.6-1.9-4.3-4.4-4.7' },
  行丧: { d: 'M6 3.5v17M6 4.5h12l-2.6 4 2.6 4H6' },
  安葬: { d: 'M6 3.5v17M6 4.5h12l-2.6 4 2.6 4H6' },
  伐木: { d: 'M12 3.5 17 12h-3.2l3.7 6H6.5l3.7-6H7zM12 18v3' },
  造车器: { d: 'M12 15.4a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1' },
  作灶: { d: 'M4.5 10.5h15v9.5h-15zM4.5 10.5 6 5.5h12l1.5 5M9 14.5v2.5M15 14.5v2.5' },
  塑绘: { d: 'M4.5 19.5 5.6 15 16 4.6a2 2 0 0 1 2.9 0l.5.5a2 2 0 0 1 0 2.9L9 18.4z' },
  针灸: { d: 'M18.5 3.5 8 14M6.5 15.5 4 18l2 2 2.5-2.5M14 6.5l3.5 3.5' },
  词讼: { d: 'M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 12h6M9.5 15.5h4' },
  出货财: { d: 'M3.5 9h17v10.5h-17zM3.5 9 5.5 4h13l2 5M9.5 13.5h5' },
  栽种: { d: 'M12 20.5V10M12 10c0-3 2-5 5-5 0 3-2 5-5 5zM12 13c0-3-2-5-5-5 0 3 2 5 5 5z' },
  问名: { d: 'M12 20.5V11M9 20.5h6M12 11c-1.9-.6-2.6-2.2-1.4-3.7C11.4 6.5 12 5.2 12 3.6c1.4 1.6 2.4 2.7 2 4.3-.3 1-.9 1.6-2 2' },
  启钻: { d: 'M4 20.5 12.5 12M13 4.5l6.5 6.5M10.5 4h9.5v9.5' },
  出火: { d: 'M12 20.5c3.6 0 6-2.3 6-5.4 0-4.3-6-11.6-6-11.6S6 10.8 6 15.1c0 3.1 2.4 5.4 6 5.4zM12 17.5c1.6 0 2.6-1 2.6-2.4 0-1.9-2.6-5-2.6-5s-2.6 3.1-2.6 5c0 1.4 1 2.4 2.6 2.4z' },
}

const FALLBACK: IconDef = { d: 'M12 13.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z', dot: true }

/** 按术语关键字匹配图标，命中不到就退回小圆点 */
export function TermIcon({ name, className = '' }: { name: string; className?: string }): ReactNode {
  const key = Object.keys(P).find((k) => name.includes(k))
  const def = key ? P[key] : FALLBACK
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={def.dot ? 2 : 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={def.d} />
    </svg>
  )
}
