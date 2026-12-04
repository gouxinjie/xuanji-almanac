import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { SOLAR_TERMS, termOrdinal } from '../data/solarTerms'
import { getJieqiState } from '../data/lunar'
import { useCalendarStore } from '../store/useCalendarStore'

const SEASONS = ['春', '夏', '秋', '冬'] as const
const SEASON_DESC: Record<string, string> = {
  春: '东风解冻 · 万物复苏',
  夏: '万物并秀 · 暑气渐盛',
  秋: '凉风有信 · 禾谷登场',
  冬: '万物收藏 · 阳气内守',
}
const SEASON_COLOR: Record<string, string> = {
  春: '#8fbf7f',
  夏: '#d9a05b',
  秋: '#c98f6a',
  冬: '#8fa8c8',
}
const HOU_LABEL = ['初候', '二候', '三候']

export function Terms() {
  const date = useCalendarStore((s) => s.currentDate)
  const todayTerm = getJieqiState(date).current.info?.index ?? 0
  const [idx, setIdx] = useState<number>(todayTerm)
  const [season, setSeason] = useState<string>(SOLAR_TERMS[todayTerm].season)
  const term = SOLAR_TERMS[idx]
  const tone = SEASON_COLOR[term.season] ?? '#e8c877'

  return (
    <div className="page-shell">
      <div className="page-head">
        <h1>二十四节气</h1>
        <p>观天象以授时 · 七十二候以辨物</p>
      </div>

      {/* 季节分段控件 */}
      <div className="panel-soft flex p-1 mb-2.5">
        {SEASONS.map((s) => {
          const on = season === s
          return (
            <button
              key={s}
              onClick={() => {
                setSeason(s)
                setIdx(SOLAR_TERMS.find((t) => t.season === s)!.index)
              }}
              className={`flex-1 py-2 rounded-[11px] font-calligraphy text-base tracking-[3px] transition-all duration-300 border ${
                on
                  ? 'text-gold bg-[rgba(232,200,119,.13)] border-[rgba(232,200,119,.28)]'
                  : 'text-muted/70 border-transparent'
              }`}
            >
              {s}
            </button>
          )
        })}
      </div>
      <div className="text-muted/70 text-[10px] tracking-[2px] text-center mb-5">{SEASON_DESC[season]}</div>

      {/* 六气格 */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {SOLAR_TERMS.filter((t) => t.season === season).map((t) => {
          const on = idx === t.index
          const now = todayTerm === t.index
          return (
            <button
              key={t.name}
              onClick={() => setIdx(t.index)}
              className={`relative rounded-xl py-3 text-center transition-all duration-300 border ${
                on
                  ? 'border-[rgba(232,200,119,.42)] bg-[rgba(232,200,119,.1)]'
                  : 'border-[rgba(232,200,119,.1)] bg-[rgba(16,22,38,.6)]'
              }`}
            >
              {now && !on && <span className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-gold" />}
              <div className={`font-calligraphy text-[17px] tracking-[2px] ${on ? 'text-gold' : 'text-ink/75'}`}>
                {t.name}
              </div>
              <div className="text-muted/55 text-[9px] mt-1 tracking-[1px]">{t.pinyin}</div>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="panel overflow-hidden"
        >
          {/* 顶部：大满字 + 元信息 */}
          <div className="relative px-5 pt-5 pb-4">
            <div
              className="absolute -right-2 -top-3 font-calligraphy text-[110px] leading-none select-none pointer-events-none"
              style={{ color: tone, opacity: 0.06 }}
            >
              {term.name[1]}
            </div>
            <div className="relative flex items-center gap-2 mb-3">
              <span
                className="text-[9px] px-2 py-0.5 rounded-full tracking-[2px]"
                style={{ color: tone, background: `${tone}1f`, border: `0.5px solid ${tone}33` }}
              >
                {term.season} · 第{termOrdinal(term.index)}个节气
              </span>
              <span className="text-muted/60 text-[9px] tracking-[1px]">黄经 {term.degree}°</span>
            </div>
            <div className="relative flex items-baseline gap-2.5">
              <span className="font-calligraphy glow-gold text-[38px] leading-none tracking-[6px] text-gold">
                {term.name}
              </span>
              <span className="text-muted/55 text-[11px] tracking-[1px]">{term.pinyin}</span>
            </div>
          </div>

          <div className="px-5">
            <p className="font-calligraphy text-ink/80 text-[13px] leading-[1.9] tracking-[1px]">{term.desc}</p>
          </div>

          {/* 三候 */}
          <div className="px-5 mt-5">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="text-jade/80 text-[10px] tracking-[3px]">七十二候</span>
              <span className="flex-1 h-px bg-[rgba(111,179,160,.18)]" />
            </div>
            <div className="flex gap-2">
              {term.hou.map((h, i) => (
                <div key={h} className="flex-1 rounded-xl bg-[rgba(111,179,160,.07)] px-1.5 py-3 text-center">
                  <div className="text-muted/50 text-[9px] mb-1.5">{HOU_LABEL[i]}</div>
                  <div className="font-calligraphy text-[#bfe0d6] text-[10px] leading-[1.75]">{h}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 习俗 / 诗词 / 养生 / 农事 */}
          <div className="px-5 mt-5 pb-5">
            {[
              ['习俗', term.custom],
              ['诗词', term.poem, term.poemAuthor],
              ['养生', term.health],
              ['农事', term.farming],
            ].map(([k, v, author], i) => (
              <div key={k} className={`flex gap-3 ${i > 0 ? 'mt-3.5 pt-3.5 border-t border-[rgba(232,200,119,.08)]' : ''}`}>
                <span className="shrink-0 font-calligraphy text-gold/85 text-[13px] tracking-[2px] w-9 leading-relaxed">
                  {k}
                </span>
                <span className="flex-1 text-ink/70 text-[12px] leading-[1.85]">
                  {v}
                  {author && <span className="text-muted/60 text-[10px] ml-1.5">— {author}</span>}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
