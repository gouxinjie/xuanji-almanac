import type { ReactNode } from 'react'

/* ── 六格信息卡图标 ──────────────────────────────────────────
   统一 24 栅格、线稿 + 极淡填充，远看是印章式的小图鉴。 */

type GlyphProps = { className?: string }

function Line({ className = '', children, strokeWidth = 1.25 }: GlyphProps & { children: ReactNode; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function Rat({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <circle cx="8.4" cy="7.6" r="2.7" fill="currentColor" fillOpacity=".12" />
      <circle cx="15.6" cy="7.6" r="2.7" fill="currentColor" fillOpacity=".12" />
      <path
        d="M12 6.4c3.5 0 6.2 2.7 6.2 6.1 0 3.6-2.8 6.2-6.2 6.2s-6.2-2.6-6.2-6.2c0-3.4 2.7-6.1 6.2-6.1z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M12 18.6c-.7.9-1.6 1.5-2.7 1.8M12 18.6c.7.9 1.6 1.5 2.7 1.8" />
      <circle cx="9.6" cy="12.2" r=".55" fill="currentColor" stroke="none" />
      <circle cx="14.4" cy="12.2" r=".55" fill="currentColor" stroke="none" />
      <path d="M12 14.2v1.4M12 15.6c-.7.5-1.5.6-2.3.4M12 15.6c.7.5 1.5.6 2.3.4" />
      <path d="M8.8 16.6 5.6 17.2M9 17.4l-3 1M15.2 16.6l3.2.6M15 17.4l3 1" opacity=".65" />
    </Line>
  )
}

function Ox({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <path d="M7.2 7.4C5 6.4 3.8 4.4 4.4 2.6c1.7.4 3 1.8 3.5 3.6M16.8 7.4c2.2-1 3.4-3 2.8-4.8-1.7.4-3 1.8-3.5 3.6" />
      <ellipse cx="5.6" cy="11.4" rx="2" ry="1.2" transform="rotate(-20 5.6 11.4)" fill="currentColor" fillOpacity=".12" />
      <ellipse cx="18.4" cy="11.4" rx="2" ry="1.2" transform="rotate(20 18.4 11.4)" fill="currentColor" fillOpacity=".12" />
      <path
        d="M6.9 8.8c0-1.2 2.3-2 5.1-2s5.1.8 5.1 2v5c0 3.2-2.3 5.6-5.1 5.6s-5.1-2.4-5.1-5.6z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <ellipse cx="12" cy="16.4" rx="3.2" ry="2.3" fill="currentColor" fillOpacity=".16" />
      <circle cx="10.9" cy="16.2" r=".5" fill="currentColor" stroke="none" />
      <circle cx="13.1" cy="16.2" r=".5" fill="currentColor" stroke="none" />
      <circle cx="9.6" cy="11.4" r=".55" fill="currentColor" stroke="none" />
      <circle cx="14.4" cy="11.4" r=".55" fill="currentColor" stroke="none" />
    </Line>
  )
}

function Tiger({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      {/* 耳 */}
      <circle cx="7.4" cy="7" r="2" fill="currentColor" fillOpacity=".16" />
      <circle cx="16.6" cy="7" r="2" fill="currentColor" fillOpacity=".16" />
      <path d="M7.7 5.4c-.4.5-.6 1-.6 1.6M16.3 5.4c.4.5.6 1 .6 1.6" opacity=".5" />
      {/* 头 */}
      <path
        d="M12 5.2c3.9 0 6.5 2.9 6.5 6.5 0 4-2.9 6.9-6.5 6.9s-6.5-2.9-6.5-6.9c0-3.6 2.6-6.5 6.5-6.5z"
        fill="currentColor"
        fillOpacity=".1"
      />
      {/* 额上王字纹 */}
      <path d="M10.2 8.1h3.6M10.6 9.7h2.8M12 8.1v2.6" />
      {/* 颊纹 */}
      <path d="M6.4 11.6c.8 0 1.5.2 2 .6M17.6 11.6c-.8 0-1.5.2-2 .6" opacity=".5" />
      {/* 眼睛 */}
      <path d="M9 12.4l1.6.3M15 12.4l-1.6.3" />
      {/* 鼻与嘴 */}
      <path d="M10.9 14.4h2.2L12 15.6z" fill="currentColor" fillOpacity=".35" />
      <path d="M12 15.6c0 .6-.4 1.1-1.2 1.2M12 15.6c0 .6.4 1.1 1.2 1.2" />
      {/* 胡须 */}
      <path d="M4 12.9l1.8.5M4.2 15.3l1.7-.6M20 12.9l-1.8.5M19.8 15.3l-1.7-.6" opacity=".5" />
    </Line>
  )
}

function Rabbit({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <ellipse cx="9.3" cy="5.2" rx="1.8" ry="4" transform="rotate(-10 9.3 5.2)" fill="currentColor" fillOpacity=".12" />
      <ellipse cx="14.7" cy="5.2" rx="1.8" ry="4" transform="rotate(10 14.7 5.2)" fill="currentColor" fillOpacity=".12" />
      <path
        d="M12 8.6c3.4 0 5.9 2.8 5.9 6.1 0 3.5-2.7 6-5.9 6s-5.9-2.5-5.9-6c0-3.3 2.5-6.1 5.9-6.1z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <circle cx="9.8" cy="13.3" r=".55" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="13.3" r=".55" fill="currentColor" stroke="none" />
      <path d="M12 15.2c-.8.5-1.6.5-2.3.1M12 15.2c.8.5 1.6.5 2.3.1M12 15.2v1.3" />
      <path d="M8.6 16.4 5.9 17.2M8.9 17.6l-2.5 1.2M15.4 16.4l2.7.8M15.1 17.6l2.5 1.2" opacity=".7" />
    </Line>
  )
}

function Dragon({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <path
        d="M12 5c3.7 0 6.4 2.9 6.4 6.4 0 3.8-2.7 6.8-6.4 6.8s-6.4-3-6.4-6.8C5.6 7.9 8.3 5 12 5z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path
        d="M9 6.4C7.8 5 7.4 3.4 8 2.2c1.4.3 2.5 1.4 2.9 3M15 6.4c1.2-1.4 1.6-3 1-4.2-1.4.3-2.5 1.4-2.9 3"
        fill="currentColor"
        fillOpacity=".14"
      />
      <path d="M6.2 12.4C4.6 12.8 3.4 14 3 15.6M17.8 12.4c1.6.4 2.8 1.6 3.2 3.2" opacity=".8" />
      <circle cx="9.5" cy="11.8" r=".6" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="11.8" r=".6" fill="currentColor" stroke="none" />
      <path d="M10.2 15.6c.6.5 1.2.7 1.8.7s1.2-.2 1.8-.7M12 15.4v1.4" />
      <path d="M8.6 8.2c-.9-.2-1.7.1-2.3.8M15.4 8.2c.9-.2 1.7.1 2.3.8" opacity=".5" />
    </Line>
  )
}

function Snake({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <path
        d="M12 4.8c3.4 0 5.6 2.5 5.6 6.2 0 3.4-1.2 6-3 8l-2.6 3.4-2.6-3.4c-1.8-2-3-4.6-3-8C6.4 7.3 8.6 4.8 12 4.8z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M7 7.6C5.2 9 4.2 11 4.2 13.4M17 7.6c1.8 1.4 2.8 3.4 2.8 5.8" opacity=".55" />
      <circle cx="9.8" cy="11.6" r=".6" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="11.6" r=".6" fill="currentColor" stroke="none" />
      <path d="M12 15.4v2.4M12 17.8l-1.4 1.8M12 17.8l1.4 1.8" />
    </Line>
  )
}

function Horse({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      {/* 长脸 */}
      <path
        d="M9 7c0-.4 1.2-.8 3-.8s3 .4 3 .8c0 2 .2 3.4.4 4.6.3 2-.1 3.8-1 5.2-.6 1-1.4 1.6-2.4 1.6s-1.8-.6-2.4-1.6c-.9-1.4-1.3-3.2-1-5.2C8.8 10.4 9 9 9 7z"
        fill="currentColor"
        fillOpacity=".1"
      />
      {/* 立耳 */}
      <path d="M9.6 7.6 9.4 3.4 11.6 6.6M14.4 7.6 14.6 3.4 12.4 6.6" fill="currentColor" fillOpacity=".14" />
      {/* 额前鬃毛 */}
      <path
        d="M12 4.4c1.2 0 2.1.9 2.3 2.1-.8-.4-1.5-.6-2.3-.6s-1.5.2-2.3.6c.2-1.2 1.1-2.1 2.3-2.1z"
        fill="currentColor"
        fillOpacity=".16"
      />
      {/* 两侧鬃毛 */}
      <path
        d="M8.9 8.6c-1 1-1.6 2.3-1.7 3.8M8.7 11.6c-.8.9-1.3 2-1.4 3.2M15.1 8.6c1 1 1.6 2.3 1.7 3.8M15.3 11.6c.8.9 1.3 2 1.4 3.2"
        opacity=".55"
      />
      {/* 眉与眼 */}
      <path d="M8.9 10.4c.7-.3 1.4-.3 2 0M15.1 10.4c-.7-.3-1.4-.3-2 0" opacity=".7" />
      <circle cx="9.9" cy="11" r=".5" fill="currentColor" stroke="none" />
      <circle cx="14.1" cy="11" r=".5" fill="currentColor" stroke="none" />
      {/* 鼻孔与口 */}
      <circle cx="11.2" cy="16.4" r=".4" fill="currentColor" stroke="none" />
      <circle cx="12.8" cy="16.4" r=".4" fill="currentColor" stroke="none" />
      <path d="M12 17.4v.8" opacity=".8" />
    </Line>
  )
}

function Goat({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <path d="M7.4 7.2C5 6.8 3.4 5 3.6 3c1.9.1 3.4 1.5 3.9 3.4M16.6 7.2c2.4-.4 4-2.2 3.8-4.2-1.9.1-3.4 1.5-3.9 3.4" />
      <ellipse cx="6" cy="11.4" rx="1.9" ry="1.1" transform="rotate(-25 6 11.4)" fill="currentColor" fillOpacity=".12" />
      <ellipse cx="18" cy="11.4" rx="1.9" ry="1.1" transform="rotate(25 18 11.4)" fill="currentColor" fillOpacity=".12" />
      <path
        d="M7.4 8.8c0-1.1 2-1.9 4.6-1.9s4.6.8 4.6 1.9v5c0 3-2 5.2-4.6 5.2s-4.6-2.2-4.6-5.2z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <circle cx="9.7" cy="11.6" r=".55" fill="currentColor" stroke="none" />
      <circle cx="14.3" cy="11.6" r=".55" fill="currentColor" stroke="none" />
      <path d="M12 15.4v1.4M12 16.8c-.7.5-1.5.7-2.3.6M12 16.8c.7.5 1.5.7 2.3.6" />
      <path d="M12 18c-.4 1.1-.4 2.1.1 3" opacity=".8" />
    </Line>
  )
}

function Monkey({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <circle cx="5.8" cy="11.8" r="2.6" fill="currentColor" fillOpacity=".12" />
      <circle cx="18.2" cy="11.8" r="2.6" fill="currentColor" fillOpacity=".12" />
      <path
        d="M12 5.4c3.7 0 6.4 2.9 6.4 6.6 0 3.9-2.8 6.9-6.4 6.9s-6.4-3-6.4-6.9c0-3.7 2.7-6.6 6.4-6.6z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <ellipse cx="12" cy="15" rx="3.6" ry="2.9" fill="currentColor" fillOpacity=".14" />
      <circle cx="9.5" cy="11.4" r=".55" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="11.4" r=".55" fill="currentColor" stroke="none" />
      <path d="M10.9 14.7h2.2M10.9 14.7c0 .7.5 1.2 1.1 1.2s1.1-.5 1.1-1.2" />
    </Line>
  )
}

function Rooster({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <path
        d="M8.8 5.9c.1-1.4 1-2.1 1.9-1.4.4-.9 1.4-1 1.9-.2.9-.1 1.5.6 1.3 1.8"
        fill="currentColor"
        fillOpacity=".18"
      />
      <path
        d="M12 5.7c3.2 0 5.5 2.4 5.5 5.5 0 3.3-2.4 5.7-5.5 5.7s-5.5-2.4-5.5-5.7c0-3.1 2.3-5.5 5.5-5.5z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M12 12.6 9.8 13.8l2.2 1.2 2.2-1.2z" fill="currentColor" fillOpacity=".2" />
      <path d="M12 15.6l-1.9 2.3 1.9.5 1.9-.5z" fill="currentColor" fillOpacity=".16" />
      <circle cx="9.5" cy="10.9" r=".55" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="10.9" r=".55" fill="currentColor" stroke="none" />
    </Line>
  )
}

function Dog({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <path
        d="M8 7.3C5.6 7.5 4.2 9.5 4.2 12c0 2.2.9 3.9 2.3 4.5.7.3 1.3-.1 1.5-.8l.4-2M16 7.3c2.4.2 3.8 2.2 3.8 4.7 0 2.2-.9 3.9-2.3 4.5-.7.3-1.3-.1-1.5-.8l-.4-2"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path
        d="M12 5.8c3.4 0 5.8 2.7 5.8 6.1 0 3.6-2.5 6.1-5.8 6.1s-5.8-2.5-5.8-6.1c0-3.4 2.4-6.1 5.8-6.1z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <ellipse cx="12" cy="16" rx="2.8" ry="2.1" fill="currentColor" fillOpacity=".14" />
      <circle cx="12" cy="15.2" r=".8" fill="currentColor" stroke="none" />
      <path d="M12 16v1M12 17c-.6.4-1.2.4-1.8 0M12 17c.6.4 1.2.4 1.8 0" />
      <circle cx="9.8" cy="11.5" r=".55" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="11.5" r=".55" fill="currentColor" stroke="none" />
    </Line>
  )
}

function Pig({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <path d="M8.4 7.4 6.2 4.4l4.2 1.4M15.6 7.4l2.2-3-4.2 1.4" fill="currentColor" fillOpacity=".16" />
      <path
        d="M12 5.8c3.5 0 6 2.8 6 6.2 0 3.6-2.6 6.4-6 6.4s-6-2.8-6-6.4c0-3.4 2.5-6.2 6-6.2z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <ellipse cx="12" cy="15.6" rx="3.4" ry="2.6" fill="currentColor" fillOpacity=".18" />
      <circle cx="10.8" cy="15.6" r=".55" fill="currentColor" stroke="none" />
      <circle cx="13.2" cy="15.6" r=".55" fill="currentColor" stroke="none" />
      <circle cx="9.6" cy="11.4" r=".55" fill="currentColor" stroke="none" />
      <circle cx="14.4" cy="11.4" r=".55" fill="currentColor" stroke="none" />
    </Line>
  )
}

const ANIMALS: Record<string, (p: GlyphProps) => ReactNode> = {
  鼠: Rat,
  牛: Ox,
  虎: Tiger,
  兔: Rabbit,
  龙: Dragon,
  蛇: Snake,
  马: Horse,
  羊: Goat,
  猴: Monkey,
  鸡: Rooster,
  狗: Dog,
  猪: Pig,
}

/** 按生肖 / 冲煞动物切换 */
export function AnimalGlyph({ animal, className = '' }: { animal: string; className?: string }) {
  const G = ANIMALS[animal] ?? Horse
  return <G className={className} />
}

function Cloud({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.25}>
      <path
        d="M6.3 16.9a3.3 3.3 0 0 1-.4-6.6 4.7 4.7 0 0 1 8.9-1.2 3.4 3.4 0 0 1 3.4 3.3 3.3 3.3 0 0 1-3.3 3.3H6.3z"
        fill="currentColor"
        fillOpacity=".14"
      />
      <path d="M8.4 11.9c.4-1 1.3-1.6 2.4-1.6" opacity=".65" />
      <path d="M4.2 18.4c1.1 1.1 2.6 1.6 4.2 1.4M19.8 18.4c-1.1 1.1-2.6 1.6-4.2 1.4" opacity=".45" />
    </Line>
  )
}

function Tree({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.15}>
      <path
        d="M12 4.2c1.5 0 2.9.7 3.8 1.8.9-.5 2-.8 3-.6 2.3.4 3.7 2.4 3.2 4.6-.2 1-.9 1.9-1.8 2.4.3.6.4 1.2.3 1.9-.2 1.9-1.8 3.3-3.7 3.3H7.2c-1.9 0-3.5-1.4-3.7-3.3-.1-.7 0-1.3.3-1.9-.9-.5-1.6-1.4-1.8-2.4-.5-2.2.9-4.2 3.2-4.6 1-.2 2.1.1 3 .6.9-1.1 2.3-1.8 3.8-1.8z"
        fill="currentColor"
        fillOpacity=".16"
      />
      <path d="M11.9 17.6v5.2M9.3 22.8h5.2" />
      <path d="M12 17.4l-2.4-2.6M12 17.4l2.4-2.6" opacity=".6" />
      <path d="M8.2 9.4c1 .6 2.3.9 3.8.9s2.8-.3 3.8-.9" opacity=".45" />
    </Line>
  )
}

/* ── 纳音五行：按金木水火土切换 ─────────────────────────── */

function Coin({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.2}>
      <circle cx="12" cy="12" r="8.2" fill="currentColor" fillOpacity=".1" />
      <rect x="9.4" y="9.4" width="5.2" height="5.2" rx=".6" />
      <path d="M12 3.8v1.5M12 18.7v1.5M3.8 12h1.5M18.7 12h1.5" opacity=".55" />
    </Line>
  )
}

function Wave({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.35}>
      <path d="M2.8 9c1.8-2 3.6-2 5.4 0s3.6 2 5.4 0 3.6-2 5.4 0" />
      <path d="M2.8 14c1.8-2 3.6-2 5.4 0s3.6 2 5.4 0 3.6-2 5.4 0" opacity=".75" />
      <path d="M2.8 19c1.8-2 3.6-2 5.4 0s3.6 2 5.4 0 3.6-2 5.4 0" opacity=".5" />
    </Line>
  )
}

function Flame({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <path
        d="M12 21c3.5 0 5.9-2.4 5.9-5.5 0-4.2-5.9-11.9-5.9-11.9S6.1 11.3 6.1 15.5C6.1 18.6 8.5 21 12 21z"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path
        d="M12 18.4c1.3 0 2.2-.9 2.2-2.1 0-1.7-2.2-4.6-2.2-4.6s-2.2 2.9-2.2 4.6c0 1.2.9 2.1 2.2 2.1z"
        fill="currentColor"
        fillOpacity=".28"
      />
    </Line>
  )
}

function Mountain({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <path d="M3.4 19.6h17.2" />
      <path
        d="M4.6 19.6c1.8-6.4 4.3-9.8 7.4-9.8s5.6 3.4 7.4 9.8"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M9.2 12.4 7.4 7.6l2.6 1.6M14.8 12.4l1.8-4.8-2.6 1.6" opacity=".65" />
    </Line>
  )
}

const ELEMENTS: Record<string, (p: GlyphProps) => ReactNode> = {
  金: Coin,
  木: Tree,
  水: Wave,
  火: Flame,
  土: Mountain,
}

/** 按纳音末字（金木水火土）切换 */
export function ElementGlyph({ element, className = '' }: { element: string; className?: string }) {
  const G = ELEMENTS[element] ?? Tree
  return <G className={className} />
}

/* ── 值神 / 宜忌：按黄道、黑道切换 ───────────────────────── */

function Knot({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <path d="M12 3.2 20.8 12 12 20.8 3.2 12z" />
      <path d="M12 7 17 12l-5 5-5-5z" />
      <path d="M12 3.2v3.8M12 17v3.8M3.2 12h3.8M17 12h3.8" opacity=".55" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </Line>
  )
}

function CloudStorm({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.2}>
      <path
        d="M6.3 15.9a3.3 3.3 0 0 1-.4-6.6 4.7 4.7 0 0 1 8.9-1.2 3.4 3.4 0 0 1 3.4 3.3 3.3 3.3 0 0 1-3.3 3.3H6.3z"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path d="M12.6 12.8 10.4 16.2h2.5l-1.2 3.4 4.3-4.6h-2.5l1.4-2.2z" fill="currentColor" fillOpacity=".3" stroke="none" />
      <path d="M8.4 18.6c.8.8 1.8 1.2 3 1.2" opacity=".5" />
    </Line>
  )
}

function SealBad({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="3.4" />
      <path d="M8.6 8.6 15.4 15.4M15.4 8.6 8.6 15.4" />
    </Line>
  )
}

/** 值神：黄道祥云 / 黑道雷云 */
export function ShenGlyph({ good, className = '' }: { good: boolean; className?: string }) {
  return good ? <Cloud className={className} /> : <CloudStorm className={className} />
}

/** 宜忌：黄道吉结 / 黑道凶印 */
export function YiJiGlyph({ good, className = '' }: { good: boolean; className?: string }) {
  return good ? <Knot className={className} /> : <SealBad className={className} />
}

/* ── 节气小图标：实心金线，风格接近器物剪影 ───────────────── */

/** 小寒：探梅 */
function Plum({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.2}>
      <path d="M4.2 20.6c2.8-1 5.2-3.2 6.7-6.4" opacity=".45" />
      <circle cx="7.1" cy="17.9" r="1.15" fill="currentColor" stroke="none" opacity=".85" />
      <circle cx="5.4" cy="19.5" r=".85" fill="currentColor" stroke="none" opacity=".6" />
      <g transform="translate(13 9.4)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-4.9"
            rx="3.3"
            ry="4.9"
            transform={`rotate(${a})`}
            fill="currentColor"
            stroke="currentColor"
            strokeWidth=".5"
            fillOpacity=".9"
          />
        ))}
        <circle r="1.7" fill="currentColor" stroke="none" />
        <circle r=".72" fill="#0c1424" stroke="none" opacity=".75" />
      </g>
    </Line>
  )
}

function Coat({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.1}>
      <path d="M9.2 4.4 12 6.2l2.8-1.8 2.4 1.8-1 3.8v10.6H7.8V10l-1-3.8z" fill="currentColor" fillOpacity=".92" />
      <path d="M9.2 5.2 6.6 6.6 4.8 8.6v5.4l2.4 1.4 1.6-1.6V9.2z" fill="currentColor" fillOpacity=".92" />
      <path d="M14.8 5.2l2.6 1.4 1.8 2v5.4l-2.4 1.4-1.6-1.6V9.2z" fill="currentColor" fillOpacity=".92" />
      <path d="M9.6 4.8 12 9.6l2.4-4.8" stroke="#0c1424" strokeWidth="1" opacity=".7" />
      <path d="M8 14.8h8" stroke="#0c1424" strokeWidth=".9" opacity=".45" />
      <path d="M6.4 10.4v3.6M17.6 10.4v3.6" stroke="#0c1424" strokeWidth=".7" opacity=".25" />
    </Line>
  )
}

function Snowflake({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.6}>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5 4.2 16.5" />
      <path d="M12 6.8 9.5 4.7M12 6.8l2.5-2.1M12 17.2l-2.5 2.1M12 17.2l2.5 2.1" />
      <path d="M6.3 9.4 5.1 6.5M6.3 14.6 5.1 17.5M17.7 9.4l1.2-2.9M17.7 14.6l1.2 2.9" />
      <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
    </Line>
  )
}

/** 大寒：岁末围炉 */
function Brazier({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      {/* 炉身 */}
      <path d="M3.6 13h16.8c0 3.4-2.8 5.8-6.2 5.8h-4.4c-3.4 0-6.2-2.4-6.2-5.8z" fill="currentColor" fillOpacity=".16" />
      <path d="M3.6 13h16.8" strokeWidth="1.5" />
      <path d="M9.2 19.2 8.2 21.2M14.8 19.2l1 2" opacity=".6" />
      {/* 炉火 */}
      <path d="M12 12.6c-2.6-2.3-3.4-4.4-2.4-6.4.6-1.2.6-2.4-.2-3.8 3 .8 4.6 2.6 4.8 5.2.2 2.2-.6 3.8-2.2 5z" fill="currentColor" fillOpacity=".9" />
      <path d="M12 10.6c-.8-.9-1-1.7-.6-2.4" stroke="#0c1424" strokeWidth=".8" opacity=".4" />
      <circle cx="6.6" cy="9.4" r=".65" fill="currentColor" stroke="none" opacity=".5" />
      <circle cx="17.6" cy="8.4" r=".55" fill="currentColor" stroke="none" opacity=".4" />
    </Line>
  )
}

function Sprout({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.8}>
      <path d="M11.9 21.2v-9" />
      <path d="M12.1 12.6c0-4 2.9-6.6 7.1-6.6 0 4-2.9 6.6-7.1 6.6z" fill="currentColor" />
      <path d="M11.6 15.5c0-3.4-2.4-5.8-5.8-5.8 0 3.4 2.4 5.8 5.8 5.8z" fill="currentColor" />
      <path d="M6.6 21.2c1.5-1.1 3.4-1.6 5.4-1.6s3.9.5 5.4 1.6" />
      <path d="M9.4 21.2h5.2" opacity=".4" />
    </Line>
  )
}

function Droplet({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      <path
        d="M12 2.6c3.5 4.3 6 7.6 6 10.9a6 6 0 1 1-12 0c0-3.3 2.5-6.6 6-10.9z"
        fill="currentColor"
        fillOpacity=".92"
      />
      <path d="M9.1 13.4c.1-1.6.9-3 2.2-4.2" stroke="#0c1424" strokeWidth="1.1" opacity=".45" />
      <path d="M14.8 16.2a3.7 3.7 0 0 1-2.7 1.3" stroke="#0c1424" strokeWidth=".9" opacity=".3" />
    </Line>
  )
}

function Wheat({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.5}>
      <path d="M12 21V7.4" />
      <path d="M11.8 8.6c-1.9-.2-3.4-1.4-4-3.2 1.9.2 3.4 1.4 4 3.2zM12.2 8.6c1.9-.2 3.4-1.4 4-3.2-1.9.2-3.4 1.4-4 3.2z" fill="currentColor" />
      <path d="M11.8 11.8c-1.9-.2-3.4-1.4-4-3.2 1.9.2 3.4 1.4 4 3.2zM12.2 11.8c1.9-.2 3.4-1.4 4-3.2-1.9.2-3.4 1.4-4 3.2z" fill="currentColor" />
      <path d="M11.8 15c-1.9-.2-3.4-1.4-4-3.2 1.9.2 3.4 1.4 4 3.2zM12.2 15c1.9-.2 3.4-1.4 4-3.2-1.9.2-3.4 1.4-4 3.2z" fill="currentColor" />
      <path d="M11.8 18.2c-1.6-.2-2.9-1.2-3.4-2.7 1.6.2 2.9 1.2 3.4 2.7zM12.2 18.2c1.6-.2 2.9-1.2 3.4-2.7-1.6.2-2.9 1.2-3.4 2.7z" fill="currentColor" opacity=".8" />
      <path d="M6.4 21h11.2" opacity=".5" />
    </Line>
  )
}

/** 谷雨：雨生百谷，秧苗出水 */
function Seedling({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      <path d="M12 18.6c0-3.8-.5-6.6-1.6-8.8M12 18.6c0-4.2.6-7.2 2-9.4M12 18.6V7.2" />
      <path d="M10.4 13.4c-2-.9-3.4-2.4-4.2-4.4M13.4 14.6c2.2-.9 3.8-2.4 4.6-4.4" opacity=".5" />
      <path d="M3.4 20.8c2.8-1 5.6-1 8.6 0M13.4 20.8c2.8-1 5-1 7.2-.2" opacity=".45" />
      <circle cx="6.2" cy="8.8" r="1" fill="currentColor" stroke="none" opacity=".45" />
      <circle cx="18.4" cy="7.4" r=".85" fill="currentColor" stroke="none" opacity=".35" />
    </Line>
  )
}

function Sun({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.6}>
      <circle cx="12" cy="12" r="4.4" fill="currentColor" fillOpacity=".9" />
      <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
    </Line>
  )
}

function LeafSolid({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      <path d="M4.4 19.6C3.2 11.4 8.2 4.2 19.6 4c.6 11.6-6.2 17-15.2 15.6z" fill="currentColor" fillOpacity=".9" />
      <path d="M4.4 19.6c2.9-5.2 6.5-9.7 12.1-13.2" stroke="#0c1424" strokeWidth="1" opacity=".55" />
    </Line>
  )
}

function CloudSolid({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <path
        d="M6.4 17.4a3.4 3.4 0 0 1-.4-6.8 4.9 4.9 0 0 1 9.2-1.3 3.5 3.5 0 0 1 2.4 6.1 3.4 3.4 0 0 1-2.2 2H6.4z"
        fill="currentColor"
        fillOpacity=".9"
      />
      <path d="M8.6 19.8h6.8M10.4 21.6h3.2" opacity=".55" />
    </Line>
  )
}

function Rain({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      <path
        d="M6.4 13.9a3.4 3.4 0 0 1-.4-6.8 4.9 4.9 0 0 1 9.2-1.3 3.5 3.5 0 0 1 2.4 6.1 3.4 3.4 0 0 1-2.2 2H6.4z"
        fill="currentColor"
        fillOpacity=".9"
      />
      <path d="M8.6 17.2 7.6 20M12 17.2 11 20M15.4 17.2 14.4 20" />
    </Line>
  )
}

function Moon({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <path d="M15.8 3.4a8.6 8.6 0 1 0 5.6 12.4 6.9 6.9 0 0 1-5.6-12.4z" fill="currentColor" fillOpacity=".9" />
      <path d="M6.6 8.2 6 10M9 18.2l-.4 1.6M4.4 14.6l1.4-.6" opacity=".6" />
    </Line>
  )
}

/** 惊蛰：春雷动，蛰虫醒 */
function Thunder({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      <path d="M14.2 2.2 6.4 13.6h4.9L9.1 21.8 17.6 9.8h-4.9z" fill="currentColor" fillOpacity=".9" />
      <path d="M3.4 6.2 5.6 7.8M20.6 16.2 18.4 14.6" opacity=".4" />
    </Line>
  )
}

/** 芒种：麦熟开镰 */
function Sickle({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      <path d="M4.4 20.6 11 14" />
      <path d="M3.4 21.6 6 19" opacity=".5" />
      <path
        d="M10.6 14.6c2.2-4 5.6-6.2 10.2-6.6-1 4.4-3.8 7.4-8.4 8.8-1 .3-1.7-.5-1.8-2.2z"
        fill="currentColor"
        fillOpacity=".9"
      />
      <path d="M11.8 16.2c2-2.4 4.2-4.1 6.8-5.1" stroke="#0c1424" strokeWidth=".9" opacity=".4" />
    </Line>
  )
}

/** 夏至：日至中天，晷影最短 */
function SunPeak({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.5}>
      <circle cx="12" cy="8.2" r="3.7" fill="currentColor" fillOpacity=".9" />
      <path d="M12 1.8v1.6M6.2 3.5l.9 1.4M17.8 3.5l-.9 1.4M2.6 8.2h1.6M19.8 8.2h1.6" />
      <path d="M12 13.9v3.9" strokeDasharray="1.1 1.7" opacity=".65" />
      <path d="M3.2 18.8h17.6" />
      <path d="M7.2 21.6c3.1-1.5 6.5-1.5 9.6 0" opacity=".4" />
    </Line>
  )
}

/** 大暑：炎蒸如焰 */
function Blaze({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <path
        d="M12 2.6c3.4 3 5.4 5.9 5.4 9.1a5.4 5.4 0 0 1-10.8 0c0-2.4 1.2-4.6 3.4-7 .2 1.7 1 3 2.2 3.8.4-2 .3-4-.2-5.9z"
        fill="currentColor"
        fillOpacity=".9"
      />
      <path d="M12 20.4a3 3 0 0 0 3-3c0-1.5-1.2-2.9-3-4.3-1.8 1.4-3 2.8-3 4.3a3 3 0 0 0 3 3z" fill="#0c1424" stroke="none" opacity=".45" />
      <path d="M12 15.6v2.4" stroke="#0c1424" strokeWidth="1" opacity=".45" />
    </Line>
  )
}

/** 白露：草叶承露 */
function DewLeaf({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <path
        d="M4.4 19.8C3.4 12.8 8 6.4 19.4 5.4c.8 8.8-4.4 13.8-15 14.4z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <path d="M4.4 19.8c3-4.8 6.8-8.6 12-11.4" strokeWidth=".9" opacity=".5" />
      <path d="M14.4 11.2c1 1.4 1.6 2.5 1.6 3.4a2.1 2.1 0 0 1-4.2 0c0-.9.6-2 1.6-3.4z" fill="currentColor" />
      <circle cx="13.6" cy="14.6" r=".62" fill="#0c1424" stroke="none" opacity=".4" />
    </Line>
  )
}

/** 秋分：昼夜相半，衡而知之 */
function Balance({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      <path d="M12 3.6v15.2M7.4 20.4h9.2" />
      <path d="M4.6 6.8h14.8" />
      <path d="M4.6 6.8 2 12.6h5.2z" fill="currentColor" fillOpacity=".22" />
      <path d="M19.4 6.8 16.8 12.6H22z" fill="currentColor" fillOpacity=".22" />
      <circle cx="12" cy="3.6" r="1.2" fill="currentColor" stroke="none" />
      <path d="M2 12.6c.9.7 1.8 1 2.6 1s1.7-.3 2.6-1M16.8 12.6c.9.7 1.8 1 2.6 1s1.7-.3 2.6-1" opacity=".6" />
    </Line>
  )
}

/** 寒露：菊有黄华 */
function Chrysanthemum({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.2}>
      <path d="M12 16.4V21" />
      <path d="M9.6 19.4c1.6-.8 3.2-.8 4.8 0" opacity=".45" />
      <g transform="translate(12 10.2)">
        {Array.from({ length: 16 }, (_, i) => i * 22.5).map((a) => (
          <ellipse key={a} cx="0" cy="-6.2" rx="1.4" ry="4" transform={`rotate(${a})`} fill="currentColor" opacity=".72" />
        ))}
        <circle r="2.5" fill="currentColor" />
        <circle r="1" fill="#0c1424" stroke="none" opacity=".5" />
      </g>
    </Line>
  )
}

/** 霜降：霜染红柿 */
function Persimmon({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.3}>
      <path d="M12 9c3.7 0 6.5 2.7 6.5 6.3S15.7 21 12 21s-6.5-2.1-6.5-5.7S8.3 9 12 9z" fill="currentColor" fillOpacity=".9" />
      <path d="M12 9.2V5.6" strokeWidth="1.5" />
      <path d="M7.4 9.4 12 11l4.6-1.6-1.3 2.4H8.7z" fill="currentColor" />
      <path d="M8.8 13c.4-1 1.1-1.7 2.2-2.1" stroke="#0c1424" strokeWidth=".9" opacity=".35" />
      <path d="M15.4 14.6c0 1.6-.9 2.8-2.4 3.6" stroke="#0c1424" strokeWidth=".8" opacity=".25" />
    </Line>
  )
}

/** 大雪：大雪封山 */
function SnowPeak({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.4}>
      <path d="M2.4 20.4 9.6 7.6l3.4 6 2.2-3.6 6.4 10.4z" fill="currentColor" fillOpacity=".14" />
      <path d="M2.4 20.4 9.6 7.6l3.4 6 2.2-3.6 6.4 10.4" />
      <path d="M7 12.2c1.2-.8 2.2-.9 3.1-.1.9-1 1.9-1.1 3.1-.5" strokeWidth="1.1" opacity=".75" />
      <path d="M12.4 17.2c1.1-.6 2.2-.6 3.3 0M5.2 17.6c1-.5 2-.5 3 0" opacity=".4" />
      <circle cx="19.4" cy="6.4" r=".8" fill="currentColor" stroke="none" opacity=".5" />
      <circle cx="4.4" cy="9.4" r=".6" fill="currentColor" stroke="none" opacity=".4" />
    </Line>
  )
}

function Heat({ className = '' }: GlyphProps) {
  return (
    <Line className={className} strokeWidth={1.5}>
      <circle cx="12" cy="9.6" r="3.8" fill="currentColor" fillOpacity=".85" />
      <path d="M12 2.8v1.6M5.4 5.8l1.1 1.1M18.6 5.8l-1.1 1.1M2.8 12h1.6M19.6 12h1.6" opacity=".8" />
      <path d="M7.4 17.4c1.4-.9 2.8-.9 4.2 0s2.8.9 4.2 0M8.4 20.2c1.2-.8 2.4-.8 3.6 0s2.4.8 3.6 0" />
    </Line>
  )
}

const TERM_GLYPH = [
  Plum, // 小寒 · 探梅
  Brazier, // 大寒 · 岁末围炉
  Sprout, // 立春 · 新芽
  Droplet, // 雨水 · 雨滴
  Thunder, // 惊蛰 · 春雷
  Tree, // 春分 · 春树
  Rain, // 清明 · 雨丝
  Seedling, // 谷雨 · 秧苗出水
  Sun, // 立夏 · 日轮
  Wheat, // 小满 · 麦渐满
  Sickle, // 芒种 · 开镰
  SunPeak, // 夏至 · 日至中天
  Heat, // 小暑 · 暑气
  Blaze, // 大暑 · 炎蒸
  LeafSolid, // 立秋 · 落叶
  CloudSolid, // 处暑 · 云收暑气
  DewLeaf, // 白露 · 草叶承露
  Balance, // 秋分 · 昼夜相半
  Chrysanthemum, // 寒露 · 菊有黄华
  Persimmon, // 霜降 · 霜染红柿
  Coat, // 立冬 · 冬衣
  Snowflake, // 小雪 · 雪花
  SnowPeak, // 大雪 · 雪封山
  Moon, // 冬至 · 长夜月
]

export function TermGlyph({ index, className = '' }: { index: number; className?: string }) {
  const G = TERM_GLYPH[((index % 24) + 24) % 24]
  return <G className={className} />
}

/* ── 节气卡右上角交节时间 ─────────────────────────────────── */
export function ClockIcon({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.4V12l3.2 2" />
    </svg>
  )
}

/* ── 节气卡右侧的季节花枝 ─────────────────────────────────── */
function Blossom({
  x,
  y,
  r,
  fill = '#f4f7fd',
  core = '#d8a75c',
}: {
  x: number
  y: number
  r: number
  fill?: string
  core?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 13})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-6.4"
          rx="4.2"
          ry="6.6"
          transform={`rotate(${a})`}
          fill={fill}
          stroke="rgba(255,255,255,.4)"
          strokeWidth=".7"
        />
      ))}
      {[0, 72, 144, 216, 288].map((a) => (
        <line key={'s' + a} x1="0" y1="0" x2="0" y2="-4.2" transform={`rotate(${a})`} stroke="#d8a75c" strokeWidth=".8" />
      ))}
      <circle r="2.1" fill={core} />
      <circle r="1.1" fill="#f3dcae" />
    </g>
  )
}

function Bud({ x, y, r = 2.4, fill = '#eef3fc' }: { x: number; y: number; r?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx={r} ry={r * 1.35} fill={fill} stroke="rgba(255,255,255,.35)" strokeWidth=".6" />
      <circle cx="0" cy={r * 0.2} r={r * 0.4} fill="#c69a58" opacity=".8" />
    </g>
  )
}

export function PlumBranch({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="xuaji-bough-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7fa5d8" stopOpacity=".16" />
          <stop offset="100%" stopColor="#7fa5d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="xuaji-bough" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#5a5754" />
          <stop offset="55%" stopColor="#7b7368" />
          <stop offset="100%" stopColor="#a3937e" />
        </linearGradient>
      </defs>

      <ellipse cx="152" cy="150" rx="92" ry="76" fill="url(#xuaji-bough-glow)" />

      {/* 主枝与侧枝 */}
      <path d="M-12 198C34 180 72 158 108 132c24-18 42-32 60-48" stroke="url(#xuaji-bough)" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <path d="M-12 198C34 180 72 158 108 132" stroke="#c3ae97" strokeWidth=".9" strokeLinecap="round" fill="none" opacity=".35" />
      <path d="M70 162c16 4 34 0 50-12" stroke="url(#xuaji-bough)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M104 136c-2-14 0-28 6-40" stroke="url(#xuaji-bough)" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M126 112c10-6 20-14 28-24" stroke="url(#xuaji-bough)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M148 92c8-4 16-6 24-7" stroke="url(#xuaji-bough)" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M88 148c-8-6-14-15-17-25" stroke="url(#xuaji-bough)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M150 92c0-6 2-10 5-14" stroke="url(#xuaji-bough)" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity=".9" />
      <path d="M118 130c6-6 12-10 20-12M92 170c6 2 12 3 18 2" stroke="url(#xuaji-bough)" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".8" />

      {/* 花与蕾 */}
      <Blossom x={104} y={134} r={12} />
      <Blossom x={150} y={116} r={9.5} />
      <Blossom x={78} y={164} r={9} />
      <Blossom x={128} y={150} r={7} />
      <Bud x={96} y={110} r={2.6} />
      <Bud x={122} y={84} r={2.2} />
      <Bud x={160} y={110} r={2} />
      <Bud x={66} y={140} r={1.8} />

      {/* 积雪 */}
      <path d="M40 172c14-5 30-10 44-22" stroke="#e8eefb" strokeWidth="1.6" strokeLinecap="round" opacity=".28" fill="none" />
      <circle cx="196" cy="40" r="1.4" fill="#e8eefb" opacity=".5" />
      <circle cx="62" cy="186" r="1.2" fill="#e8eefb" opacity=".4" />
      <circle cx="150" cy="30" r="1" fill="#e8eefb" opacity=".45" />
      <circle cx="108" cy="60" r="1.2" fill="#e8eefb" opacity=".35" />
    </svg>
  )
}

/** 春：桃花枝 */
export function SpringBranch({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="xuaji-spring-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8fc08a" stopOpacity=".14" />
          <stop offset="100%" stopColor="#8fc08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="xuaji-spring-bough" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#4b4741" />
          <stop offset="60%" stopColor="#6d6152" />
          <stop offset="100%" stopColor="#95836b" />
        </linearGradient>
      </defs>

      <ellipse cx="150" cy="150" rx="92" ry="76" fill="url(#xuaji-spring-glow)" />
      <path d="M-12 198C36 178 74 148 106 114c18-20 32-42 44-66" stroke="url(#xuaji-spring-bough)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M64 168c18 2 36-4 52-16M104 118c-2-14 0-26 6-38M128 106c10-8 18-18 24-30M96 132c-8-6-14-14-17-24" stroke="url(#xuaji-spring-bough)" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      <g fill="#5f7f5a" opacity=".6">
        <ellipse cx="78" cy="160" rx="3.4" ry="8" transform="rotate(-38 78 160)" />
        <ellipse cx="112" cy="146" rx="3.2" ry="7.6" transform="rotate(24 112 146)" />
        <ellipse cx="96" cy="100" rx="3" ry="7" transform="rotate(-58 96 100)" />
        <ellipse cx="140" cy="82" rx="3" ry="7" transform="rotate(40 140 82)" />
        <ellipse cx="70" cy="130" rx="2.8" ry="6.6" transform="rotate(-20 70 130)" />
      </g>

      <Blossom x={112} y={116} r={13} fill="#f7dde5" core="#d19a52" />
      <Blossom x={146} y={96} r={10} fill="#f9e6ec" core="#d19a52" />
      <Blossom x={88} y={152} r={9} fill="#f7dde5" core="#d19a52" />
      <Blossom x={162} y={128} r={7} fill="#f9e6ec" core="#d19a52" />
      <Bud x={126} y={78} r={2.6} fill="#f3cbd8" />
      <Bud x={98} y={94} r={2.2} fill="#f3cbd8" />
      <Bud x={154} y={70} r={2} fill="#f3cbd8" />

      <ellipse cx="52" cy="148" rx="2" ry="3.4" transform="rotate(-25 52 148)" fill="#f7dde5" opacity=".45" />
      <ellipse cx="176" cy="54" rx="1.8" ry="3" transform="rotate(30 176 54)" fill="#f7dde5" opacity=".4" />
    </svg>
  )
}

/** 夏：荷塘 */
export function LotusArt({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="xuaji-summer-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7fb0c8" stopOpacity=".15" />
          <stop offset="100%" stopColor="#7fb0c8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="xuaji-pad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2e4b55" />
          <stop offset="100%" stopColor="#162b36" />
        </linearGradient>
        <linearGradient id="xuaji-lotus" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#d98fa8" />
          <stop offset="100%" stopColor="#fbeef3" />
        </linearGradient>
      </defs>

      <ellipse cx="150" cy="140" rx="96" ry="80" fill="url(#xuaji-summer-glow)" />
      <path d="M28 184c24-8 48-8 72 0s48 8 72 0" stroke="#7fb0c8" strokeWidth="1.2" opacity=".18" fill="none" />
      <path d="M44 168c20-6 40-6 60 0s40 6 60 0" stroke="#7fb0c8" strokeWidth="1" opacity=".12" fill="none" />

      <ellipse cx="86" cy="158" rx="56" ry="36" fill="url(#xuaji-pad)" opacity=".9" />
      <path d="M86 122v72M40 146l46 22 46-22M52 132l34 26M120 132l-34 26M86 158l-30 30M86 158l30 30" stroke="#5d7f88" strokeWidth=".7" opacity=".45" />
      <circle cx="70" cy="146" r="2.2" fill="#cfe4ec" opacity=".5" />
      <circle cx="104" cy="164" r="1.6" fill="#cfe4ec" opacity=".4" />

      <path d="M132 198c0-24 6-48 16-68" stroke="#4f6f60" strokeWidth="2.4" fill="none" />
      <g transform="translate(150 106)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse key={a} cx="0" cy="-11" rx="5" ry="12" transform={`rotate(${a})`} fill="url(#xuaji-lotus)" opacity=".82" />
        ))}
        {[22, 94, 166, 238, 310].map((a) => (
          <ellipse key={'i' + a} cx="0" cy="-6" rx="3.6" ry="8" transform={`rotate(${a})`} fill="#fdf6f8" opacity=".9" />
        ))}
        <circle r="2.6" fill="#d8a75c" />
      </g>

      <path d="M172 84c-4 16-4 34 0 50" stroke="#4f6f60" strokeWidth="1.4" fill="none" opacity=".7" />
      <g transform="translate(172 74) rotate(16)">
        <ellipse rx="4" ry="10" fill="url(#xuaji-lotus)" />
        <path d="M0-10v20" stroke="#c9a08f" strokeWidth=".6" opacity=".5" />
      </g>

      <circle cx="46" cy="72" r="1.2" fill="#e9f2f0" opacity=".45" />
      <circle cx="66" cy="98" r=".9" fill="#e9f2f0" opacity=".3" />
    </svg>
  )
}

const MAPLE_LEAF =
  'M0-13 3.4-5.6 10.6-8.2 6.6-1.8 12 3 4.6 4.4 5.4 12 0 6.4-5.4 12-4.6 4.4-12 3-6.6-1.8-10.6-8.2-3.4-5.6Z'

function MapleLeaf({ x, y, scale, rotate, fill }: { x: number; y: number; scale: number; rotate: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}>
      <path d={MAPLE_LEAF} fill={fill} />
      <path d="M0 6.4v9M0 0l-4.6-5.8M0 0l4.6-5.8M0 0l-8.6-2.2M0 0l8.6-2.2" stroke="#7d4326" strokeWidth=".7" opacity=".4" />
    </g>
  )
}

/** 秋：枫枝 */
export function MapleBranch({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="xuaji-autumn-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d99a5b" stopOpacity=".15" />
          <stop offset="100%" stopColor="#d99a5b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="xuaji-autumn-bough" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#4c4238" />
          <stop offset="60%" stopColor="#6f5d49" />
          <stop offset="100%" stopColor="#8d7558" />
        </linearGradient>
        <linearGradient id="xuaji-maple-a" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#b56a3c" />
          <stop offset="100%" stopColor="#e0ab62" />
        </linearGradient>
        <linearGradient id="xuaji-maple-b" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#9c5530" />
          <stop offset="100%" stopColor="#c9884c" />
        </linearGradient>
      </defs>

      <ellipse cx="152" cy="150" rx="92" ry="76" fill="url(#xuaji-autumn-glow)" />
      <path d="M-12 198C34 180 72 158 106 128c22-18 40-40 54-64" stroke="url(#xuaji-autumn-bough)" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M68 164c16 4 34 0 50-12M104 132c-2-14 0-26 6-38M128 108c10-6 18-16 24-28M92 146c-8-6-14-14-17-24" stroke="url(#xuaji-autumn-bough)" strokeWidth="2.4" strokeLinecap="round" fill="none" />

      <MapleLeaf x={114} y={116} scale={1.15} rotate={-8} fill="url(#xuaji-maple-a)" />
      <MapleLeaf x={152} y={98} scale={0.95} rotate={18} fill="url(#xuaji-maple-b)" />
      <MapleLeaf x={84} y={162} scale={0.82} rotate={-20} fill="url(#xuaji-maple-b)" />
      <MapleLeaf x={170} y={136} scale={0.6} rotate={30} fill="url(#xuaji-maple-a)" />

      <circle cx="132" cy="150" r="2.6" fill="#a8503c" opacity=".8" />
      <circle cx="139" cy="157" r="2" fill="#a8503c" opacity=".65" />
      <circle cx="66" cy="140" r="1.8" fill="#a8503c" opacity=".55" />

      <g transform="translate(60 178) scale(.4) rotate(40)" opacity=".45">
        <path d={MAPLE_LEAF} fill="#c98247" />
      </g>
    </svg>
  )
}

const SEASON_ART: Record<string, (p: GlyphProps) => ReactNode> = {
  春: SpringBranch,
  夏: LotusArt,
  秋: MapleBranch,
  冬: PlumBranch,
}

/** 节气卡装饰随季节切换：春桃 / 夏荷 / 秋枫 / 冬梅 */
export function SeasonArt({ season, className = '' }: { season: string; className?: string }) {
  const G = SEASON_ART[season] ?? PlumBranch
  return <G className={className} />
}
