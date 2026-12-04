import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { SOLAR_TERMS, termOrdinal } from '../data/solarTerms'
import { getJieqiState, getTermSpan } from '../data/lunar'
import { useCalendarStore } from '../store/useCalendarStore'
import { AmbientBackdrop } from '../ui/AmbientBackdrop'
import { SeasonArt } from '../ui/glyphs'

const SEASONS = ['春', '夏', '秋', '冬'] as const
type Season = (typeof SEASONS)[number]

const SEASON_DESC: Record<Season, string> = {
  春: '东风解冻 · 万物复苏',
  夏: '万物并秀 · 暑气渐盛',
  秋: '凉风有信 · 禾谷登场',
  冬: '万物收藏 · 阳气内守',
}
const HOU_LABEL = ['初候', '二候', '三候']
/** 四季在传统顺序上的第一个节气，切季时落在季节的起点而不是数组首位 */
const SEASON_OPENING: Record<Season, string> = { 春: '立春', 夏: '立夏', 秋: '立秋', 冬: '立冬' }
/** 月建地支序：立春起寅月，每个节气半个月，两节气共一月 */
const MONTH_ZHI = '寅卯辰巳午未申酉戌亥子丑'
const monthZhi = (index: number) => MONTH_ZHI[((index - 2 + 24) % 24) >> 1]
/** 交节时刻：11月22日 15:23 */
const fmtMoment = (d: Date) => `${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`

export function Terms() {
  const date = useCalendarStore((s) => s.currentDate)
  const selectedTerm = useCalendarStore((s) => s.selectedTerm)
  const selectTerm = useCalendarStore((s) => s.selectTerm)
  // 跟随 store 里的查看日期（首页可切日期），不一定是"今天"
  const viewTerm = useMemo(() => getJieqiState(date).current.info?.index ?? 0, [date])
  // 选中态与首页节气面板共用，首页选过某个节气再进来能接着看
  const idx = selectedTerm ?? viewTerm
  const term = SOLAR_TERMS[idx]
  // 四季条与六气格都跟着选中节气走，不必再单独存一份季节状态
  const season = term.season
  /** 交节时刻、下一节气、三候区间与倒计时，口径与首页节气面板一致 */
  const detail = useMemo(() => getTermSpan(date, idx), [idx, date])

  return (
    <div className="page-shell">
      <AmbientBackdrop />
      {/* 页头 */}
      <div className="relative pb-5 pt-2">
        <div className="flex items-end gap-2">
          <h1
            className="gold-title font-calligraphy text-[34px] leading-none tracking-[7px]"
            style={{
              backgroundImage: 'linear-gradient(180deg,#f8e7bd 0%,#e9c97c 48%,#c69f56 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 0 18px rgba(233,201,124,.26))',
            }}
          >
            二十四节气
          </h1>
          <CloudFlourish className="mb-1.5 h-7 w-[78px] text-gold/45" />
        </div>
        <p className="mt-3 text-[11px] tracking-[3px] text-[#d5cebe]/85">观天象以授时 · 七十二候以辨物</p>
      </div>

      {/* 四季切换 */}
      <div
        role="group"
        aria-label="按季节筛选节气"
        className="flex h-[54px] items-stretch gap-1 rounded-[16px] border border-[rgba(154,174,208,.18)] bg-[rgba(11,18,32,.55)] p-1"
      >
        {SEASONS.map((s) => {
          const on = season === s
          return (
            <button
              key={s}
              aria-pressed={on}
              onClick={() => {
                // 切季落在该季起点节气上，跨界选中会同步给首页节气卡与星盘
                const opening = SOLAR_TERMS.find((t) => t.name === SEASON_OPENING[s])
                if (opening) selectTerm(opening.index)
              }}
              className={`relative flex-1 rounded-[13px] font-calligraphy text-[20px] tracking-[4px] transition-all duration-300 ${
                on ? 'text-gold' : 'text-[#8d91a3]/80'
              }`}
              style={
                on
                  ? {
                      border: '1px solid rgba(233,201,124,.7)',
                      background: 'linear-gradient(180deg,rgba(233,201,124,.17),rgba(233,201,124,.03))',
                      boxShadow: '0 0 24px -6px rgba(233,201,124,.55), inset 0 1px 0 rgba(255,255,255,.14)',
                    }
                  : undefined
              }
            >
              {s}
              {on && (
                <SeasonMark season={s} className="absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold/75" />
              )}
            </button>
          )
        })}
      </div>

      {/* 季节释义 */}
      <div className="mt-4 mb-5 flex items-center gap-2.5">
        <span className="h-px flex-1 bg-[linear-gradient(to_right,transparent,rgba(233,201,124,.26))]" />
        <Diamond className="h-1.5 w-1.5 text-gold/40" />
        <span className="text-[11px] tracking-[3px] text-[#bdb6a6]">{SEASON_DESC[season]}</span>
        <Diamond className="h-1.5 w-1.5 text-gold/40" />
        <span className="h-px flex-1 bg-[linear-gradient(to_left,transparent,rgba(233,201,124,.26))]" />
      </div>

      {/* 六气格 */}
      <div role="group" aria-label={`${season}季节气`} className="grid grid-cols-3 gap-3">
        {SOLAR_TERMS.filter((t) => t.season === season).map((t) => {
          const on = idx === t.index
          const now = viewTerm === t.index
          return (
            <button
              key={t.name}
              aria-pressed={on}
              aria-label={`${t.name} ${t.pinyin}${now ? '（当前节气）' : ''}`}
              onClick={() => selectTerm(t.index)}
              className="relative flex h-[80px] flex-col items-center justify-center overflow-hidden rounded-[14px] transition-all duration-300"
              style={
                on
                  ? {
                      border: '1px solid rgba(233,201,124,.62)',
                      background: 'linear-gradient(180deg,rgba(96,74,36,.5),rgba(30,26,22,.86))',
                      boxShadow: '0 0 26px -8px rgba(233,201,124,.7), inset 0 1px 0 rgba(255,255,255,.1)',
                    }
                  : {
                      border: '1px solid rgba(140,160,200,.14)',
                      background: 'linear-gradient(180deg,rgba(22,32,54,.85),rgba(10,16,28,.9))',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.04)',
                    }
              }
            >
              <SeasonMark
                season={t.season}
                className={`pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-[58%] ${
                  on ? 'text-gold/[0.12]' : 'text-[#9fb2d0]/[0.06]'
                }`}
              />
              {now && !on && (
                <span aria-hidden="true" className="absolute right-2 top-2 h-1 w-1 rounded-full bg-gold/80" />
              )}
              <span className={`relative font-calligraphy text-[21px] tracking-[2px] ${on ? 'text-gold' : 'text-[#ded4c3]'}`}>
                {t.name}
              </span>
              <span className="relative mt-1.5 text-[11px] tracking-[1px] text-[#8f94a3]">{t.pinyin}</span>
            </button>
          )
        })}
      </div>

      {/* 浏览往期节气时给一个回当前位置的快捷入口；高度固定，避免整页跳动 */}
      <div className="mt-2.5 flex h-[26px] items-center justify-end">
        {idx !== viewTerm && (
          <button
            type="button"
            onClick={() => selectTerm(null)}
            className="flex items-center gap-1.5 rounded-full border border-[rgba(233,201,124,.22)] bg-[rgba(233,201,124,.06)] px-3 py-1 text-[10.5px] tracking-[1.5px] text-gold/80 transition-colors active:bg-[rgba(233,201,124,.12)]"
          >
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/70" />
            回到当前节气 · {SOLAR_TERMS[viewTerm].name}
          </button>
        )}
      </div>

      {/* 详情：切换时只做淡入上浮，不设退场动画，避免卡片离场瞬间整页跳动 */}
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="relative mt-2.5 overflow-hidden rounded-[18px] border border-[rgba(150,170,210,.14)]"
        style={{ background: 'linear-gradient(165deg,rgba(20,31,52,.94),rgba(8,13,24,.97))' }}
      >
        {/* 右上角：季节花枝底纹 + 氛围光 + 大满字 */}
        <div
          className="pointer-events-none absolute -right-8 -top-10 h-44 w-[64%] opacity-40"
          style={{
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,.95), transparent 92%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,.95), transparent 92%)',
          }}
          aria-hidden="true"
        >
          <SeasonArt season={term.season} className="h-full w-full" />
        </div>
        <div
          className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full"
          style={{ background: `radial-gradient(circle,${term.color}2e,transparent 68%)` }}
        />
        <div
          className="pointer-events-none absolute -right-1 top-2 font-calligraphy text-[104px] leading-none select-none"
          style={{ color: term.color, opacity: 0.09 }}
          aria-hidden="true"
        >
          {term.name.at(-1)}
        </div>

        <div className="relative px-5 pt-4">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full border border-[rgba(150,170,210,.22)] bg-[rgba(23,33,52,.85)] px-3 py-[5px] text-[10.5px] tracking-[1.5px] text-[#cfc8b8]">
              {term.season} · 第{termOrdinal(term.index)}个节气
            </span>
            <span className="text-[10.5px] tracking-[1px] text-[#9aa0ad]">黄经 {term.degree}°</span>
            <span className="text-[10.5px] tracking-[1px] text-[#8b8f9c]">斗柄指{monthZhi(term.index)}</span>
            {detail && (
              <span className="ml-auto whitespace-nowrap text-[10.5px] tracking-[1px] text-[#9fd0bb]">
                {detail.inTerm ? (
                  <>
                    距{detail.next.name}
                    <span className="mx-1 font-calligraphy text-[14px] leading-none text-[#c7e5d6]">
                      {detail.daysLeft}
                    </span>
                    天
                  </>
                ) : (
                  <>历时 {detail.spanDays} 天</>
                )}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <h2 className="font-calligraphy text-[34px] leading-none tracking-[5px] text-gold glow-gold">
              {term.name}
            </h2>
            <span className="text-[12.5px] tracking-[1px] text-[#8f94a3]">{term.pinyin}</span>
          </div>

          {detail && (
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10.5px] tracking-[.5px] text-ink/60">
              <span>交节 {fmtMoment(detail.start.time)}</span>
              <span className="text-ink/30">·</span>
              <span>
                下一节气 {detail.next.name} {fmtMoment(detail.next.time)}
              </span>
            </div>
          )}

          <p className="mt-4 font-calligraphy text-[15px] leading-[1.95] tracking-[1px] text-ink/85">{term.desc}</p>
        </div>

        {/* 三候 */}
        <div className="relative px-5 mt-5">
          <div className="mb-2.5 flex items-center gap-2">
            <Diamond className="h-1.5 w-1.5 text-jade/70" />
            <span className="text-jade/85 text-[11.5px] tracking-[3px]">七十二候</span>
            <Diamond className="h-1 w-1 text-jade/45" />
            <span className="h-px flex-1 bg-[linear-gradient(to_right,rgba(111,179,160,.22),transparent)]" />
          </div>
          <div className="flex gap-2">
            {term.hou.map((h, i) => {
              const active = detail?.activeHou === i
              return (
                <div
                  key={h}
                  className={`flex-1 rounded-[12px] border px-1 py-3 text-center transition-colors duration-300 ${
                    active
                      ? 'border-[rgba(127,212,193,.4)] bg-[rgba(127,212,193,.08)]'
                      : 'border-[rgba(255,255,255,.055)] bg-[rgba(255,255,255,.035)]'
                  }`}
                >
                  <div
                    className={`mb-1.5 flex items-center justify-center gap-1 text-[11.5px] ${
                      active ? 'text-jade/85' : 'text-[#d5cfc2]/70'
                    }`}
                  >
                    {HOU_LABEL[i]}
                    {active && (
                      <span className="rounded-full bg-[rgba(127,212,193,.16)] px-1.5 py-px text-[9px] tracking-[1px] text-jade">
                        今<span className="sr-only">（当前所处之候）</span>
                      </span>
                    )}
                  </div>
                  <div className="font-calligraphy text-[#e8e1d3] text-[clamp(11px,3vw,13px)] leading-[1.7]">{h}</div>
                  {detail && (
                    <div className="mt-1.5 text-[10px] tracking-[.5px] text-ink/55">{detail.houRanges[i]}</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* 习俗 / 诗词 / 养生 / 农事 */}
        <div className="relative px-5 mt-5 pb-5">
          {[
            ['习俗', term.custom],
            ['诗词', term.poem, term.poemAuthor],
            ['养生', term.health],
            ['农事', term.farming],
          ].map(([k, v, author], i) => (
            <div
              key={k}
              className={`flex gap-3 ${i > 0 ? 'mt-3.5 pt-3.5 border-t border-[rgba(232,200,119,.08)]' : ''}`}
            >
              <span className="shrink-0 w-9 font-calligraphy text-gold/85 text-[13.5px] tracking-[2px] leading-relaxed">
                {k}
              </span>
              <span className="flex-1 text-ink/70 text-[13px] leading-[1.85]">
                {v}
                {author && <span className="text-muted/60 text-[10.5px] ml-1.5 whitespace-nowrap">— {author}</span>}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 页末收束：节气歌，交代二十四节气的顺序与月内分布 */}
      <div className="relative mt-7 pb-2 text-center">
        <div className="mb-4 flex items-center justify-center gap-2.5">
          <span className="h-px w-12 bg-[linear-gradient(to_right,transparent,rgba(233,201,124,.28))]" />
          <Diamond className="h-1.5 w-1.5 text-gold/40" />
          <span className="text-[11px] tracking-[3px] text-[#bdb6a6]">节气歌</span>
          <Diamond className="h-1.5 w-1.5 text-gold/40" />
          <span className="h-px w-12 bg-[linear-gradient(to_left,transparent,rgba(233,201,124,.28))]" />
        </div>
        <p className="font-calligraphy text-[13px] leading-[2.1] tracking-[2.5px] text-ink/65">
          春雨惊春清谷天，夏满芒夏暑相连
          <br />
          秋处露秋寒霜降，冬雪雪冬小大寒
        </p>
        <p className="mt-3 text-[10px] tracking-[1.5px] text-ink/55">每月两节不变更 · 最多相差一两天</p>
      </div>
    </div>
  )
}

/** 标题右侧的祥云纹样 */
function CloudFlourish({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 78 30"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 23.5c-3.4 0-6.2-2.8-6.2-6.2 0-3.2 2.4-5.8 5.5-6.1.6-3.6 3.7-6.3 7.4-6.3 3.5 0 6.5 2.4 7.3 5.6 3.2-.6 6.5 1.8 6.5 5.3 0 2.9-2.4 5.3-5.3 5.3H10z" />
      <path d="M12.5 17.6c1.1-1.5 3.2-1.7 4.7-.4" opacity=".55" />
      <path d="M32 21c9-4.6 19-7 31-7" strokeDasharray="1.5 4" opacity=".5" />
      <circle cx="67" cy="10.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Diamond({ className = '' }: { className?: string }) {
  return <span className={`inline-block rotate-45 border border-current ${className}`} aria-hidden="true" />
}

/** 四季对应的极简图形，用作卡片底纹与选中项角标 */
function SeasonMark({ season, className = '' }: { season: Season; className?: string }) {
  const base = {
    viewBox: '0 0 40 40',
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  if (season === '春') {
    return (
      <svg {...base}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="20" cy="12" rx="4.2" ry="6" transform={`rotate(${deg} 20 20)`} />
        ))}
        <circle cx="20" cy="20" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (season === '夏') {
    return (
      <svg {...base}>
        <circle cx="20" cy="20" r="7" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path key={deg} d="M20 7.5v3.2" transform={`rotate(${deg} 20 20)`} />
        ))}
      </svg>
    )
  }
  if (season === '秋') {
    return (
      <svg {...base}>
        <path d="M13 30c-2-9 3-15 12-17 1 9-4 15-12 17z" />
        <path d="M14.5 28.5c2.5-5 5.5-8 9-10.5" opacity=".7" />
      </svg>
    )
  }
  return (
    <svg {...base}>
      {[0, 60, 120].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 20 20)`}>
          <path d="M20 6v28" />
          <path d="M20 11.5l-3.4-3.4M20 11.5l3.4-3.4M20 28.5l-3.4 3.4M20 28.5l3.4 3.4" />
        </g>
      ))}
    </svg>
  )
}
