import type { CSSProperties, ReactNode } from 'react'

/** 描金标题渐变：三阶金色 + 柔光 */
const GOLD_TEXT: CSSProperties = {
  backgroundImage: 'linear-gradient(180deg,#fbeecb 0%,#eccb82 46%,#c69a4d 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  filter: 'drop-shadow(0 0 20px rgba(233,201,124,.32))',
}

/** 页面主标题：描金渐变裁切文字 */
export function GoldTitle({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <h1 className={`gold-text font-calligraphy ${className}`} style={GOLD_TEXT}>
      {children}
    </h1>
  )
}

/** 祥云纹样，用作面板与卡片底纹 */
export function CloudMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 70"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 48c-7 0-12.5-5-12.5-11.2S12.7 25.6 19 25.6c1-7.6 7.5-13.2 15.4-13.2 7.3 0 13.3 4.7 15.3 11.2 6.6-1.4 13.2 3.3 13.2 9.8 0 5.8-4.7 10.4-10.6 10.4H20z" />
      <path d="M72 48c-5.8 0-10.5-4.2-10.5-9.4s4.3-9.3 9.9-9.3c.9-5.6 5.7-9.8 11.6-9.8 6 0 10.9 4.3 11.7 9.9 5.2-.8 10.3 3 10.3 8.1 0 5.9-4.9 10.5-11 10.5H72z" opacity=".85" />
      <path d="M8 60c18-5 36-6.4 55-3.4s33 1.4 49-4.6" strokeDasharray="2 5" opacity=".5" />
    </svg>
  )
}

/** 夜空山月与楼阁剪影 */
export function HeroArt({ className = '' }: { className?: string }) {
  const dots = [
    [150, 22, 1],
    [176, 44, 0.8],
    [198, 16, 0.7],
    [220, 36, 1.1],
    [236, 12, 0.8],
    [118, 54, 0.7],
    [258, 88, 0.9],
    [206, 66, 0.6],
    [146, 78, 0.8],
    [330, 40, 0.9],
    [316, 22, 0.7],
  ] as const

  return (
    <svg viewBox="0 0 360 200" className={className} aria-hidden="true" preserveAspectRatio="xMaxYMid slice">
      <defs>
        <radialGradient id="jq-moon">
          <stop offset="0%" stopColor="#f8ebcd" stopOpacity=".95" />
          <stop offset="40%" stopColor="#ecd8ab" stopOpacity=".35" />
          <stop offset="100%" stopColor="#ecd8ab" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jq-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a608c" stopOpacity=".5" />
          <stop offset="100%" stopColor="#131c30" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="jq-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#28395a" stopOpacity=".85" />
          <stop offset="100%" stopColor="#0c1424" stopOpacity=".98" />
        </linearGradient>
        <linearGradient id="jq-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1322" />
          <stop offset="100%" stopColor="#050a14" />
        </linearGradient>
        <linearGradient id="jq-haze" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9db4dd" stopOpacity="0" />
          <stop offset="60%" stopColor="#9db4dd" stopOpacity=".18" />
          <stop offset="100%" stopColor="#9db4dd" stopOpacity="0" />
        </linearGradient>
      </defs>

      {dots.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#e6ecf8" opacity={0.28 + (i % 3) * 0.18} />
      ))}

      {/* 月轮 */}
      <circle cx="268" cy="56" r="66" fill="url(#jq-moon)" />
      <circle cx="268" cy="56" r="27" fill="#f7e9c8" opacity=".42" />
      <circle cx="268" cy="56" r="27" fill="none" stroke="#fbf0d6" strokeOpacity=".55" strokeWidth=".8" />

      {/* 远山 → 中山 → 近山 */}
      <path
        d="M0 148 28 116 54 136 86 92 116 126 146 100 176 132 204 112 234 140 264 118 292 144 324 120 360 142V200H0z"
        fill="url(#jq-far)"
      />
      <path
        d="M0 170 34 142 68 164 104 130 138 160 172 138 208 166 244 144 278 170 314 148 360 172V200H0z"
        fill="url(#jq-mid)"
      />
      <path d="M0 188 42 170 84 188 124 168 166 190 208 174 250 192 296 176 334 192 360 184V200H0z" fill="url(#jq-near)" />

      {/* 山间薄雾 */}
      <rect x="96" y="120" width="180" height="1" fill="url(#jq-haze)" opacity=".7" />
      <rect x="60" y="136" width="150" height="1" fill="url(#jq-haze)" opacity=".5" />

      {/* 楼阁剪影 */}
      <g fill="#04080f">
        <path d="M292 112h30v88h-30z" />
        <path d="M301 88h12v24h-12z" />
        <path d="M305 66h4v22h-4z" />
        <path d="M276 113c7-2 11-6 13-11 3 5 7 8 13 8s10-3 13-8c2 5 6 9 13 11-7 2-16 3-26 3s-19-1-26-3z" />
        <path d="M284 91c5-2 9-5 11-9 2 4 6 6 10 6s8-2 10-6c2 4 6 7 11 9-6 2-13 2-21 2s-15 0-21-2z" />
        <path d="M292 71c4-1 7-4 8-7 2 3 4 5 8 5s6-2 8-5c1 3 4 6 8 7-5 1-10 1-16 1s-11 0-16-1z" />
      </g>
      {/* 阁中灯火 */}
      <rect x="303" y="150" width="6" height="11" fill="#e9c97c" opacity=".45" />
      <rect x="303" y="128" width="6" height="7" fill="#e9c97c" opacity=".3" />

      {/* 花枝 */}
      <g stroke="#c9b79a" strokeOpacity=".25" strokeWidth="1" fill="none">
        <path d="M338 26c6 12 10 26 9 40" />
        <path d="M345 40c4-3 8-4 12-3M342 54c4-2 9-2 13 0M348 68c4-2 9-1 12 1" />
      </g>
      <g fill="#f2dfc2" fillOpacity=".4">
        <circle cx="357" cy="37" r="2.2" />
        <circle cx="355" cy="54" r="2" />
        <circle cx="360" cy="69" r="1.8" />
      </g>
    </svg>
  )
}

/** 日期两侧的描金箭线：长线 + 圆环 + 指甲盖箭头，箭头指向文字 */
export function RingArrow({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 46 8"
      className={`h-2 w-[46px] shrink-0 ${flip ? '-scale-x-100' : ''} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1.4 4h29.2" />
      <circle cx="34.6" cy="4" r="1.7" />
      <path d="M38.4 4h5.2" />
      <path d="M40.6 1.8 44.2 4l-3.6 2.2" />
    </svg>
  )
}
