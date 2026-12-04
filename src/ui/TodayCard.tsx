import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { getDayAlmanac, getHours, getJieqiState } from '../data/lunar'
import { SOLAR_TERMS } from '../data/solarTerms'
import { useCalendarStore } from '../store/useCalendarStore'
import { AnimalGlyph, ElementGlyph, ShenGlyph, TermGlyph, YiJiGlyph } from './glyphs'
import { TermIcon } from './icons'

const ELEMENT_TONE: Record<string, string> = {
  金: '#cbb27d',
  木: '#8fa78f',
  水: '#7fa6c8',
  火: '#c88374',
  土: '#b9a284',
}

const ACCENT = {
  jade: { rgb: '127,212,193', text: 'text-jade', body: '#cfeee6', grad: '18,38,40' },
  cinnabar: { rgb: '223,90,80', text: 'text-cinnabar', body: '#f3d3cf', grad: '32,20,26' },
}

function StepButton({ dir, onClick, label }: { dir: 'prev' | 'next'; onClick: () => void; label: string }) {
  const gid = `step-chevron-${dir}`
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`group absolute top-1/2 -translate-y-1/2 w-9 h-9 rounded-full p-px transition-transform duration-200 active:scale-[.9] ${
        dir === 'prev' ? 'left-0' : 'right-0'
      }`}
      style={{
        background:
          'linear-gradient(150deg, rgba(247,227,178,.92) 0%, rgba(233,201,124,.34) 36%, rgba(233,201,124,.16) 64%, rgba(247,227,178,.7) 100%)',
        boxShadow: '0 0 14px -6px rgba(233,201,124,.6)',
      }}
    >
      <span
        className="flex items-center justify-center w-full h-full rounded-full transition-colors group-active:bg-[rgba(233,201,124,.14)]"
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(39,51,75,.96) 0%, rgba(7,11,21,.98) 74%)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,.08), inset 0 -6px 11px -7px rgba(0,0,0,.95)',
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[17px] h-[17px] drop-shadow-[0_0_4px_rgba(233,201,124,.4)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fdf2d4" />
              <stop offset="100%" stopColor="#d9b673" />
            </linearGradient>
          </defs>
          <path
            d={dir === 'prev' ? 'M15 5.6 8.7 12 15 18.4' : 'M9 5.6 15.3 12 9 18.4'}
            stroke={`url(#${gid})`}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  )
}

function YinYangCard({
  tone,
  title,
  sub,
  items,
}: {
  tone: 'jade' | 'cinnabar'
  title: string
  sub: string
  items: string[]
}) {
  const a = ACCENT[tone]
  return (
    <div
      className="relative rounded-[18px] p-px overflow-hidden"
      style={{
        background: `linear-gradient(152deg, rgba(${a.rgb},.62) 0%, rgba(${a.rgb},.12) 38%, rgba(255,255,255,.04) 100%)`,
      }}
    >
      <div
        className="relative rounded-[17px] px-4 pt-4 pb-4 overflow-hidden h-full"
        style={{ background: `linear-gradient(158deg, rgba(${a.grad},.9) 0%, rgba(9,13,24,.96) 72%)` }}
      >
        <div
          className="absolute -left-8 -top-10 w-28 h-28 rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, rgba(${a.rgb},.26), transparent 68%)` }}
        />

        <div className="relative flex items-center gap-2">
          <span className={`font-calligraphy text-[34px] leading-none ${a.text}`}>{title}</span>
          <span
            className="flex-1 h-px"
            style={{ background: `linear-gradient(to right, rgba(${a.rgb},.5), rgba(${a.rgb},.06))` }}
          />
          <span className="text-[9px] tracking-[1.5px] text-ink/55 whitespace-nowrap">{sub}</span>
        </div>

        <div className="relative flex flex-wrap gap-1.5 mt-3.5">
          {items.map((it) => (
            <span
              key={it}
              className="flex items-center gap-1 rounded-full pl-1.5 pr-2 py-[6px] text-[10px] tracking-[0.2px]"
              style={{
                background: `rgba(${a.rgb},.08)`,
                border: `0.5px solid rgba(${a.rgb},.26)`,
                color: a.body,
              }}
            >
              <TermIcon name={it} className={`w-3 h-3 shrink-0 ${a.text}`} />
              <span className="whitespace-nowrap">{it}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TodayCard() {
  const date = useCalendarStore((s) => s.currentDate)
  const shiftDate = useCalendarStore((s) => s.shiftDate)
  const a = useMemo(() => getDayAlmanac(date), [date])
  const hours = useMemo(() => getHours(date), [date])
  const jq = useMemo(() => getJieqiState(date), [date])
  const term = SOLAR_TERMS[jq.current.info?.index ?? 0]
  const chongAnimal = a.chong.replace(/[（(][^）)]*[）)]/g, '').charAt(0) || a.animal
  const element = a.naYin.slice(-1)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.round((date.getTime() - today.getTime()) / 86400000)
  const label = diff === 0 ? '今日' : diff > 0 ? `后 ${diff} 天` : `前 ${-diff} 天`
  const nowHour = new Date().getHours()

  return (
    <motion.div
      key={date.toISOString()}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
    >
      {/* 大日期 */}
      <div className="relative flex items-center justify-center mt-1">
        <StepButton dir="prev" label="前一天" onClick={() => shiftDate(-1)} />

        <div className="flex items-baseline gap-1.5">
          <span className="font-date text-ink text-[54px] leading-none tracking-[1px]">{a.solarM}</span>
          <span className="font-calligraphy text-gold/85 text-[20px] leading-none">月</span>
          <span className="font-date text-ink text-[54px] leading-none tracking-[1px]">{a.solarD}</span>
          <span className="font-calligraphy text-gold/85 text-[20px] leading-none">日</span>
        </div>

        <StepButton dir="next" label="后一天" onClick={() => shiftDate(1)} />
      </div>

      {/* 农历 */}
      <div className="flex items-center justify-center gap-3 mt-3">
        <span className="h-px w-9 bg-gradient-to-r from-transparent to-[rgba(233,201,124,.5)]" />
        <span className="font-calligraphy text-gold text-[13px] tracking-[3px]">
          {a.lunarMonth} · {a.lunarDay} · 周{a.week}
        </span>
        <span className="h-px w-9 bg-gradient-to-l from-transparent to-[rgba(233,201,124,.5)]" />
      </div>

      <div className="text-center text-muted/70 text-[11px] tracking-[2px] mt-2.5">
        {a.yearGZ}年 · {a.monthGZ}月 · {a.dayGZ}日
      </div>

      {/* 宜忌 */}
      <div className="grid grid-cols-2 gap-2.5 mt-6">
        <YinYangCard tone="jade" title="宜" sub={label === '今日' ? '诸事大吉' : label} items={a.yi.slice(0, 4)} />
        <YinYangCard tone="cinnabar" title="忌" sub="不宜之事" items={a.ji.slice(0, 4)} />
      </div>

      {/* 六格信息：图标 + 双行文字，细线分格 */}
      <div
        className="grid grid-cols-3 mt-3 overflow-hidden rounded-[15px] border border-[rgba(233,201,124,.15)]"
        style={{
          background: 'linear-gradient(180deg, rgba(23,33,54,.72), rgba(10,16,28,.8))',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.04), 0 10px 26px -20px rgba(0,0,0,.9)',
        }}
      >
        {[
          {
            k: '生肖',
            v: a.animal,
            icon: <AnimalGlyph animal={a.animal} className="w-8 h-8" />,
            color: '#c3b291',
            valueCls: 'text-ink/90',
          },
          {
            k: '冲煞',
            v: `${chongAnimal}煞${a.sha}`,
            icon: <AnimalGlyph animal={chongAnimal} className="w-8 h-8" />,
            color: '#c99a8a',
            valueCls: 'text-ink/90',
          },
          {
            k: '值神',
            v: a.tianShen,
            icon: <ShenGlyph good={a.isHuangDao} className="w-8 h-8" />,
            color: a.isHuangDao ? '#7fb9a4' : '#c47a6f',
            valueCls: 'text-ink/90',
          },
          {
            k: '五行',
            v: a.naYin,
            icon: <ElementGlyph element={element} className="w-8 h-8" />,
            color: ELEMENT_TONE[element] ?? '#b9a888',
            valueCls: 'text-ink/90',
          },
          {
            k: '节气',
            v: term.name,
            icon: <TermGlyph index={term.index} className="w-8 h-8" />,
            color: term.color,
            valueCls: 'text-ink/90',
          },
          {
            k: '宜忌',
            v: a.isHuangDao ? '黄道吉日' : '黑道之日',
            icon: <YiJiGlyph good={a.isHuangDao} className="w-8 h-8" />,
            color: a.isHuangDao ? '#6fbfa0' : '#b86f64',
            valueCls: a.isHuangDao ? 'text-[#6fbfa0]' : 'text-[#b86f64]',
          },
        ].map((c, i) => (
          <div
            key={c.k}
            className={`flex items-center gap-2 px-2 py-3 border-[rgba(255,255,255,.075)] ${
              i % 3 !== 2 ? 'border-r' : ''
            } ${i < 3 ? 'border-b' : ''}`}
          >
            <span className="shrink-0 opacity-90" style={{ color: c.color }}>
              {c.icon}
            </span>
            <div className="min-w-0">
              <div className="text-[9px] text-ink/40 tracking-[1.5px] leading-none">{c.k}</div>
              <div className={`font-calligraphy text-[14px] leading-none mt-1.5 truncate ${c.valueCls}`}>{c.v}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-title mt-8">
        <span>十二时辰</span>
      </div>
      <div className="grid grid-cols-6 gap-2">
        {hours.map((h) => {
          const active = nowHour === parseInt(h.range) || nowHour === (parseInt(h.range) + 1) % 24
          const dot = active ? '#e9c97c' : h.level === 'good' ? '#4fc79a' : h.level === 'bad' ? '#e0553f' : '#4aa3e0'
          return (
            <div
              key={h.zhi}
              className={`rounded-[13px] border pt-2 pb-2.5 text-center transition-all duration-300 ${
                active
                  ? 'border-[rgba(233,201,124,.72)] shadow-[0_0_20px_-4px_rgba(233,201,124,.55),inset_0_1px_0_rgba(255,255,255,.14)]'
                  : 'border-[rgba(233,201,124,.1)]'
              }`}
              style={
                active
                  ? { background: 'linear-gradient(180deg, rgba(233,201,124,.16), rgba(233,201,124,.03))' }
                  : { background: 'linear-gradient(180deg, rgba(22,31,50,.82), rgba(12,18,31,.72))' }
              }
            >
              <div className={`font-calligraphy text-[20px] leading-none ${active ? 'text-gold glow-gold' : 'text-ink/88'}`}>
                {h.zhi}
              </div>
              <div className={`text-[9px] leading-none mt-1.5 tracking-tight ${active ? 'text-gold/80' : 'text-[#bcae91]/70'}`}>
                {h.range}
              </div>
              <span
                className="block w-[6px] h-[6px] rounded-full mx-auto mt-2"
                style={{ background: dot, boxShadow: active ? '0 0 8px rgba(233,201,124,.85)' : undefined }}
              />
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
