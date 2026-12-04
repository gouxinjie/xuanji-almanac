import { useMemo, type ReactNode } from 'react'
import { getDayAlmanac } from '../data/lunar'
import { CalendarIcon, ChevronLeft } from './icons'
import { CloudMotif, GoldTitle, HeroArt, RingArrow } from './ornaments'
import { AmbientBackdrop } from './AmbientBackdrop'

/**
 * 某一日的黄历详览，内嵌在择吉页中展示。
 * onBack 交还给吉日列表，日期由调用方传入（跟随全局当前日期）。
 */
export function DayDetail({ date, onBack }: { date: Date; onBack: () => void }) {
  const a = useMemo(() => getDayAlmanac(date), [date])

  const element = a.naYin.slice(-1)
  const chong = a.chong.replace(/[（(][^）)]*[）)]/g, '') || a.animal
  const auspicious = a.isHuangDao

  return (
    <div className="page-shell">
      <AmbientBackdrop />
      {/* 页脚山水：两侧与上缘用夜色渐隐，避免在 440 宽容器里露出矩形硬边 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[230px] overflow-hidden">
        <FootArt className="h-full w-full select-none opacity-70" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, var(--color-night) 0%, transparent 20%, transparent 80%, var(--color-night) 100%), linear-gradient(to bottom, var(--color-night) 0%, transparent 44%)',
          }}
        />
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={onBack}
          className="mb-3 inline-flex items-center gap-1 rounded-full border border-[rgba(233,201,124,.28)] bg-[rgba(10,16,29,.62)] py-[6px] pl-2 pr-3 text-[11px] tracking-[2px] text-gold/85 transition-colors active:bg-[rgba(233,201,124,.12)]"
        >
          <ChevronLeft className="h-3.5 w-3.5 text-gold/70" />
          返回吉日
        </button>

        <section className="relative mb-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-7 z-0 h-[148px] w-[252px] select-none"
            style={{
              WebkitMaskImage: 'radial-gradient(125% 105% at 100% 0%, #000 48%, transparent 86%)',
              maskImage: 'radial-gradient(125% 105% at 100% 0%, #000 48%, transparent 86%)',
            }}
          >
            <HeroArt className="h-full w-full" />
          </div>

          <div className="relative">
            <div className="flex items-start gap-1.5">
              <GoldTitle className="text-[38px] leading-none tracking-[7px]">黄历详览</GoldTitle>
              <span
                aria-hidden="true"
                className="mt-1 flex h-[30px] w-[23px] shrink-0 -rotate-2 flex-col items-center justify-center rounded-[3px] border border-[#b8473a]/85 bg-[#a3352b]/20 font-calligraphy text-[10px] leading-[13px] text-[#dd9080] shadow-[0_0_12px_rgba(168,58,48,.25)]"
              >
                <span>詳</span>
                <span>覽</span>
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <RingArrow className="text-gold/45" />
              <p className="text-[12.5px] tracking-[2px] text-[#e7dcc5]/90">
                {a.solarY}年{a.solarM}月{a.solarD}日 · 周{a.week}
              </p>
              <RingArrow flip className="text-gold/45" />
            </div>
            <p className="mt-2 text-[11px] tracking-[2px] text-muted/65">
              农历{a.lunarMonthCN}月{a.lunarDay} · {a.yearGZ}年 · {a.monthGZ}月 · {a.dayGZ}日
            </p>
          </div>
        </section>

        {/* 当日概要：值神 / 日干支 / 冲煞 */}
        <section aria-label="当日概要" className="detail-panel relative z-10 mb-4 animate-fade-up">
          <div className="grid grid-cols-3 divide-x divide-[rgba(233,201,124,.13)]">
            <div className="flex flex-col items-center px-1.5 py-[15px]">
              <div className="flex items-center gap-1.5">
                <CalendarIcon className="h-3.5 w-3.5 shrink-0 text-gold/85" />
                <span className="text-[10px] tracking-[1px] text-[#e4d7bc]/85">值日星神</span>
              </div>
              <div
                className={`mt-3 font-calligraphy text-[26px] leading-none tracking-[2px] ${
                  auspicious ? 'text-gold' : 'text-cinnabar'
                }`}
              >
                {a.tianShen}
              </div>
              <div
                className={`mt-2.5 text-[11px] leading-none tracking-[3px] ${
                  auspicious ? 'text-gold/70' : 'text-cinnabar/85'
                }`}
              >
                {a.tianShenLuck}
              </div>
            </div>

            <div className="flex flex-col items-center px-1.5 py-[15px]">
              <div className="flex items-center gap-1.5">
                <StarIcon className="h-3.5 w-3.5 shrink-0 text-jade/85" />
                <span className="text-[10px] tracking-[1px] text-[#e4d7bc]/85">日干支</span>
              </div>
              <div className="mt-3 font-calligraphy text-[26px] leading-none tracking-[2px] text-jade">
                {a.dayGZ}
                <span className="text-[20px]">{element}</span>
              </div>
              <div className="mt-2.5 text-[11px] leading-none tracking-[2px] text-muted/70">{a.naYin}</div>
            </div>

            <div className="flex flex-col items-center px-1.5 py-[15px]">
              <div className="flex items-center gap-1.5">
                <BoltIcon className="h-3.5 w-3.5 shrink-0 text-gold/85" />
                <span className="text-[10px] tracking-[1px] text-[#e4d7bc]/85">冲煞</span>
              </div>
              <div className="mt-3 font-calligraphy text-[26px] leading-none tracking-[2px] text-ink/90">
                冲{chong}
              </div>
              <div className="mt-2.5 text-[11px] leading-none tracking-[2px] text-muted/70">煞{a.sha}</div>
            </div>
          </div>
        </section>

        {/* 宜忌：完整列出当日所宜所忌 */}
        <Card title="宜忌" badge={<YiJiGlyph />} className="animate-fade-up" delay={60}>
          <CloudMotif className="pointer-events-none absolute -right-6 -top-5 h-[66px] w-[118px] text-[#8ea2cc]/[0.06]" />
          <div className="relative mt-3.5 space-y-3.5">
            <YiJiRow tone="jade" label="宜" items={a.yi} empty="今日无所宜" />
            <YiJiRow tone="cinnabar" label="忌" items={a.ji} empty="今日无忌讳" />
          </div>
        </Card>

        {/* 神位方位 */}
        <Card title="神位方位" badge={<CompassGlyph />} className="animate-fade-up" delay={110}>
          <CloudMotif className="pointer-events-none absolute -bottom-4 -right-6 h-[62px] w-[112px] text-[#8ea2cc]/[0.06]" />
          <div className="relative mt-3.5 grid grid-cols-3 gap-2.5">
            {[
              { k: '喜神', pos: a.xiPos, gua: a.xiGua, rgb: '233,201,124' },
              { k: '福神', pos: a.fuPos, gua: a.fuGua, rgb: '127,212,193' },
              { k: '财神', pos: a.caiPos, gua: a.caiGua, rgb: '214,164,102' },
            ].map((s) => (
              <div
                key={s.k}
                className="rounded-[12px] border border-white/[0.055] bg-[rgba(7,11,21,.55)] px-2 py-3 text-center"
              >
                <div className="text-[10.5px] tracking-[2px] text-muted/75">{s.k}</div>
                <div className="mt-2 font-calligraphy text-[20px] leading-none" style={{ color: `rgb(${s.rgb})` }}>
                  {s.pos}
                </div>
                <div className="mt-1.5 text-[9.5px] tracking-[1px] text-muted/45">{s.gua}卦</div>
              </div>
            ))}
          </div>
        </Card>

        {/* 彭祖百忌 */}
        <Card title="彭祖百忌" badge={<YinYangGlyph />} className="animate-fade-up" delay={160}>
          <CloudMotif className="pointer-events-none absolute -right-6 -top-5 h-[66px] w-[118px] text-[#8ea2cc]/[0.07]" />
          <div className="relative mt-3.5 grid grid-cols-2 gap-2.5">
            {[
              ['天干之忌', a.pengZuGan],
              ['地支之忌', a.pengZuZhi],
            ].map(([k, v]) => (
              <div key={k} className="rounded-[12px] border border-white/[0.055] bg-[rgba(7,11,21,.55)] px-3.5 py-3.5">
                <div className="text-[10.5px] tracking-[1.5px] text-muted/75">{k}</div>
                <div className="mt-2 text-[14px] leading-[1.6] tracking-[0.5px] text-ink/85">{spacePeng(v)}</div>
              </div>
            ))}
          </div>
          <p className="relative mt-3 flex items-start gap-1.5 text-[10px] leading-[1.7] tracking-[0.5px] text-muted/85">
            <span aria-hidden="true" className="mt-[5px] h-[3px] w-[3px] shrink-0 rotate-45 bg-gold/45" />
            天干、地支各系一忌，逢此日宜避所忌之事，属民间避讳之说。
          </p>
        </Card>

        {/* 吉神宜趋 */}
        <Card title="吉神宜趋" tone="jade" badge={<JadeGlyph />} className="animate-fade-up" delay={210}>
          <CloudMotif className="pointer-events-none absolute -right-6 -top-5 h-[66px] w-[118px] text-[#8ea2cc]/[0.06]" />
          <div className="relative mt-3.5 flex flex-wrap gap-x-2 gap-y-2">
            {a.jiShen.length ? (
              a.jiShen.map((s) => (
                <Chip key={s} tone="jade">
                  {s}
                </Chip>
              ))
            ) : (
              <span className="text-[11px] tracking-[1px] text-muted/60">今日无吉神值日</span>
            )}
          </div>
        </Card>

        {/* 凶煞宜忌 */}
        <Card title="凶煞宜忌" tone="cinnabar" badge={<FlameGlyph />} className="animate-fade-up" delay={260}>
          <CloudMotif className="pointer-events-none absolute -bottom-4 -left-5 h-[62px] w-[112px] text-[#8ea2cc]/[0.06]" />
          <div className="relative mt-3.5 flex flex-wrap gap-x-2 gap-y-2">
            {a.xiongSha.length ? (
              a.xiongSha.map((s) => (
                <Chip key={s} tone="cinnabar">
                  {s}
                </Chip>
              ))
            ) : (
              <span className="text-[11px] tracking-[1px] text-muted/60">今日无凶煞值日</span>
            )}
          </div>
        </Card>

        <p className="relative mt-6 text-center text-[10px] leading-relaxed tracking-[1px] text-muted/40">
          数据来源 lunar-javascript 权威历表 · 仅供民俗文化参考
        </p>
      </div>
    </div>
  )
}

/* ── 卡片骨架 ────────────────────────────────────────────── */

const TONE = {
  gold: '233,201,124',
  jade: '127,212,193',
  cinnabar: '223,90,80',
} as const

function Card({
  title,
  tone = 'gold',
  badge,
  children,
  className = '',
  delay = 0,
}: {
  title: string
  tone?: keyof typeof TONE
  badge: ReactNode
  children: ReactNode
  className?: string
  delay?: number
}) {
  const rgb = TONE[tone]
  return (
    <section
      aria-label={title}
      className={`detail-panel relative mb-[18px] px-4 py-4 ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full"
          style={{
            border: `1px solid rgba(${rgb},.5)`,
            background: `radial-gradient(circle at 50% 42%, rgba(${rgb},.18), rgba(${rgb},.03) 72%)`,
            boxShadow: `0 0 14px -4px rgba(${rgb},.45)`,
            color: `rgb(${rgb})`,
          }}
        >
          {badge}
        </span>
        <h2 className="font-calligraphy text-[17px] tracking-[3px] text-gold">{title}</h2>
        <span
          aria-hidden="true"
          className="h-px flex-1"
          style={{ background: `linear-gradient(to right, rgba(${rgb},.42), rgba(${rgb},.02))` }}
        />
      </div>
      {children}
    </section>
  )
}

function Chip({ tone, children }: { tone: 'jade' | 'cinnabar'; children: string }) {
  const rgb = tone === 'jade' ? '96,178,162' : '176,74,64'
  return (
    <span
      className="rounded-[10px] px-[9px] py-[5px] font-calligraphy text-[12.5px] leading-none tracking-[1px]"
      style={{
        color: tone === 'jade' ? '#c3e3d9' : '#efc6bf',
        background: `linear-gradient(180deg, rgba(${rgb},.42), rgba(${rgb},.22))`,
        border: `0.5px solid rgba(${rgb},.34)`,
      }}
    >
      {children}
    </span>
  )
}

/** 彭祖百忌为四字一句，中间留白便于断读 */
function spacePeng(text: string): string {
  if (!text || text.length <= 4) return text
  return `${text.slice(0, 4)} ${text.slice(4)}`
}

/** 一行「宜」或「忌」：圆形字标 + 数量 + 条目 */
function YiJiRow({
  label,
  tone,
  items,
  empty,
}: {
  label: string
  tone: 'jade' | 'cinnabar'
  items: string[]
  empty: string
}) {
  const rgb = tone === 'jade' ? '127,212,193' : '223,90,80'
  return (
    <div>
      <div className="mb-2.5 flex items-center gap-2.5">
        <span
          className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full font-calligraphy text-[13px] leading-none"
          style={{
            color: `rgb(${rgb})`,
            border: `1px solid rgba(${rgb},.5)`,
            background: `rgba(${rgb},.08)`,
            boxShadow: `0 0 10px -4px rgba(${rgb},.6)`,
          }}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className="h-px flex-1"
          style={{ background: `linear-gradient(to right, rgba(${rgb},.32), transparent)` }}
        />
        <span className="text-[9px] tracking-[1px] text-muted/45">{items.length} 项</span>
      </div>
      <div className="flex flex-wrap gap-x-2 gap-y-2">
        {items.length ? (
          items.map((s) => (
            <Chip key={s} tone={tone}>
              {s}
            </Chip>
          ))
        ) : (
          <span className="text-[11px] tracking-[1px] text-muted/60">{empty}</span>
        )}
      </div>
    </div>
  )
}

/* ── 图标 ────────────────────────────────────────────────── */

function StarIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.11 6.47L12 17.45 6.19 20.5 7.3 14.03 2.6 9.45l6.5-.95z" />
    </svg>
  )
}

function BoltIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.6 2.2 5.4 13.4h4.9l-.9 8.4 8.2-11.2h-4.9z" />
    </svg>
  )
}

/** 太极：金色阴阳鱼 */
function YinYangGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.6" stroke="currentColor" strokeWidth="1" opacity=".75" />
      <path d="M12 3.4a4.3 4.3 0 0 1 0 8.6 4.3 4.3 0 0 0 0 8.6 8.6 8.6 0 0 0 0-17.2z" fill="currentColor" />
      <circle cx="12" cy="7.7" r="1.45" fill="#0a1020" />
      <circle cx="12" cy="16.3" r="1.45" fill="currentColor" />
    </svg>
  )
}

/** 吉神：青玉宝相花 */
function JadeGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[17px] w-[17px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 12V8.9M12 12l2.9 1.9M12 12l-2.9 1.9M12 12v3.1" opacity=".9" />
      <circle cx="12" cy="7.2" r="1.75" fill="currentColor" stroke="none" />
      <circle cx="15.4" cy="14.3" r="1.55" fill="currentColor" stroke="none" />
      <circle cx="8.6" cy="14.3" r="1.55" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17.4" r="1.35" fill="currentColor" stroke="none" opacity=".8" />
      <path d="M12 12.4c-1.1-.2-1.6-1.1-1-1.9.5-.7 1.4-.6 1.9 0" />
    </svg>
  )
}

/** 凶煞：丹朱焰 */
function FlameGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" aria-hidden="true">
      <path
        d="M11.6 4.2c2.6 1.9 4 4.1 4 6.5 0 1-.2 1.9-.6 2.7 1-.5 1.8-1.5 2.3-2.9 1.2 1.8 1.8 3.6 1.8 5.2 0 3.1-2.5 5.2-5.7 5.2s-5.9-2.3-5.9-5.3c0-1.6.6-3.2 1.8-4.8.5 1.4 1.3 2.4 2.3 2.9-.4-.8-.6-1.7-.6-2.7 0-2.4 1.4-4.6 4.6-6.8z"
        fill="currentColor"
        opacity=".92"
      />
      <path d="M12 11.4 8.5 20M12 11.4 15.5 20" stroke="#0a0f1c" strokeWidth="1.3" strokeLinecap="round" opacity=".8" />
    </svg>
  )
}

/** 宜忌：一勾一叉 */
function YiJiGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[17px] w-[17px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.2 8.6 6.6 11 11.6 5.6" />
      <path d="M13.6 17.4 20.2 10.6M20.2 17.4 13.6 10.6" opacity=".85" />
    </svg>
  )
}

/** 神位方位：罗盘指针 */
function CompassGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[17px] w-[17px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.1" opacity=".55" />
      <path d="M9.4 14.6 14.9 9.1" />
      <path d="M9.9 9.1h5v5" />
    </svg>
  )
}

/* ── 页脚山水 ────────────────────────────────────────────── */

function FootArt({ className = '' }: { className?: string }) {
  const dust = [
    [286, 96, 1.1],
    [308, 128, 0.9],
    [66, 132, 1],
    [104, 158, 0.8],
    [244, 156, 0.9],
    [330, 176, 1.2],
    [176, 190, 0.7],
    [42, 186, 0.9],
    [372, 148, 0.8],
  ] as const

  return (
    <svg viewBox="0 0 400 230" className={className} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="dt-ridge-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c3f66" stopOpacity=".3" />
          <stop offset="100%" stopColor="#101a2c" stopOpacity=".1" />
        </linearGradient>
        <linearGradient id="dt-ridge-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16223a" stopOpacity=".78" />
          <stop offset="100%" stopColor="#070b14" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id="dt-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e9c97c" stopOpacity="0" />
          <stop offset="45%" stopColor="#e9c97c" stopOpacity=".55" />
          <stop offset="100%" stopColor="#e9c97c" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="dt-fog">
          <stop offset="0%" stopColor="#8ea6d6" stopOpacity=".2" />
          <stop offset="100%" stopColor="#8ea6d6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="200" cy="196" rx="200" ry="52" fill="url(#dt-fog)" />

      <path
        d="M0 168 C36 152 58 166 92 150 C126 134 150 158 184 148 C218 138 246 162 282 150 C318 138 352 158 400 144V230H0z"
        fill="url(#dt-ridge-far)"
      />
      <path
        d="M0 198 C34 186 60 200 94 190 C128 180 152 202 188 194 C224 186 250 204 286 196 C322 188 358 202 400 190V230H0z"
        fill="url(#dt-ridge-mid)"
      />
      <path
        d="M0 198 C34 186 60 200 94 190 C128 180 152 202 188 194 C224 186 250 204 286 196 C322 188 358 202 400 190"
        fill="none"
        stroke="url(#dt-rim)"
        strokeWidth=".8"
        opacity=".35"
      />

      <g fill="#e9c97c">
        {dust.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} opacity={0.14 + (i % 3) * 0.1} />
        ))}
      </g>
    </svg>
  )
}
