import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { getDayAlmanac, getYearJieqi } from '../data/lunar'
import { useCalendarStore } from '../store/useCalendarStore'

const WEEK = ['日', '一', '二', '三', '四', '五', '六']

const atMidnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

interface Cell {
  day: number
  /** 农历日；初一改显月份，如「腊月」 */
  lunar: string
  term?: { name: string; color: string }
}

/** 农历日与节气在月内固定不变，切月来回翻时直接复用 */
const cellCache = new Map<string, (Cell | null)[]>()

function buildCells(year: number, month: number, terms: Map<string, { name: string; color: string }>) {
  const key = `${year}-${month}`
  const cached = cellCache.get(key)
  if (cached) return cached

  const lead = new Date(year, month, 1).getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells: (Cell | null)[] = Array.from({ length: lead }, () => null)
  for (let day = 1; day <= days; day++) {
    const a = getDayAlmanac(new Date(year, month, day))
    cells.push({
      day,
      lunar: a.lunarDay === '初一' ? `${a.lunarMonthCN}月` : a.lunarDay,
      term: terms.get(`${year}-${month}-${day}`),
    })
  }
  // 补满最后一周，免得末行只剩一两格时高度塌下去
  while (cells.length % 7 !== 0) cells.push(null)
  cellCache.set(key, cells)
  return cells
}

function Chevron({ dir }: { dir: 'prev' | 'next' }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path
        d={dir === 'prev' ? 'M14.6 5.8 8.4 12l6.2 6.2' : 'M9.4 5.8 15.6 12l-6.2 6.2'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** 主体只在打开期间挂载，每次打开都从当前查看日期重新起月，无需额外同步 */
function PickerCard({ onClose }: { onClose: () => void }) {
  const date = useCalendarStore((s) => s.currentDate)
  const setDate = useCalendarStore((s) => s.setDate)
  const [ym, setYm] = useState(() => ({ y: date.getFullYear(), m: date.getMonth() }))
  const [today] = useState(() => atMidnight(new Date()))

  // 节气点：当月若有交节，格子里把农历日换成节气名
  const terms = useMemo(() => {
    const map = new Map<string, { name: string; color: string }>()
    for (const t of getYearJieqi(ym.y)) {
      map.set(`${t.time.getFullYear()}-${t.time.getMonth()}-${t.time.getDate()}`, {
        name: t.name,
        color: t.info?.color ?? '#e9c97c',
      })
    }
    return map
  }, [ym.y])

  const cells = useMemo(() => buildCells(ym.y, ym.m, terms), [ym, terms])
  // 月建干支与农历月名：取当月十五，避开交节换月的边界日
  const monthMeta = useMemo(() => {
    const a = getDayAlmanac(new Date(ym.y, ym.m, 15))
    return { gz: a.monthGZ, lunar: `${a.lunarMonthCN}月` }
  }, [ym])

  const shiftMonth = (step: number) => {
    const d = new Date(ym.y, ym.m + step, 1)
    setYm({ y: d.getFullYear(), m: d.getMonth() })
  }

  const pick = (day: number) => {
    setDate(new Date(ym.y, ym.m, day))
    onClose()
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="选择日期"
      initial={{ scale: 0.94, y: 12 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.96, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="fortune-card w-full max-w-[340px] px-4 pt-4 pb-3.5"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="relative z-10">
        {/* 月份切换 */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => shiftMonth(-1)}
            aria-label="上个月"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(233,201,124,.24)] bg-[rgba(233,201,124,.05)] text-gold/85 transition-colors active:bg-[rgba(233,201,124,.15)]"
          >
            <Chevron dir="prev" />
          </button>

          <div className="text-center">
            <div className="font-calligraphy text-[21px] leading-none tracking-[3px] text-gold glow-gold">
              {ym.y}年{ym.m + 1}月
            </div>
            <div className="mt-1.5 text-[9.5px] leading-none tracking-[2px] text-ink/40">
              {monthMeta.gz}月 · 农历{monthMeta.lunar}
            </div>
          </div>

          <button
            onClick={() => shiftMonth(1)}
            aria-label="下个月"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(233,201,124,.24)] bg-[rgba(233,201,124,.05)] text-gold/85 transition-colors active:bg-[rgba(233,201,124,.15)]"
          >
            <Chevron dir="next" />
          </button>
        </div>

        {/* 星期表头 */}
        <div className="mt-4 grid grid-cols-7">
          {WEEK.map((w, i) => (
            <div
              key={w}
              className={`text-center text-[9.5px] leading-none tracking-[1px] ${
                i === 0 || i === 6 ? 'text-gold/45' : 'text-ink/35'
              }`}
            >
              {w}
            </div>
          ))}
        </div>

        {/* 月历 */}
        <div className="mt-1.5 grid grid-cols-7 gap-y-[3px]">
          {cells.map((c, i) => {
            if (!c) return <span key={`blank-${i}`} className="h-[42px]" aria-hidden="true" />
            const t = new Date(ym.y, ym.m, c.day).getTime()
            const isToday = t === today.getTime()
            const isSel = t === date.getTime()
            return (
              <button
                key={c.day}
                onClick={() => pick(c.day)}
                aria-label={`${ym.y}年${ym.m + 1}月${c.day}日${c.term ? ` ${c.term.name}` : ` ${c.lunar}`}`}
                aria-current={isSel ? 'date' : undefined}
                className={`flex h-[42px] flex-col items-center justify-center rounded-[11px] transition-colors ${
                  isSel ? '' : 'active:bg-[rgba(233,201,124,.1)]'
                }`}
                style={
                  isSel
                    ? {
                        background: 'linear-gradient(180deg,#f6e2b0 0%,#d3ae66 100%)',
                        boxShadow: '0 4px 16px -7px rgba(233,201,124,.7), inset 0 1px 0 rgba(255,255,255,.5)',
                      }
                    : isToday
                      ? { border: '1px solid rgba(233,201,124,.42)' }
                      : undefined
                }
              >
                <span
                  className={`font-date text-[15px] leading-none ${
                    isSel ? 'font-semibold text-[#241806]' : isToday ? 'text-gold' : 'text-ink/85'
                  }`}
                >
                  {c.day}
                </span>
                <span
                  className={`mt-[3px] text-[8.5px] leading-none tracking-tight ${
                    isSel ? 'text-[#3a2a10]/75' : isToday ? 'text-gold/70' : 'text-ink/38'
                  }`}
                  style={!isSel && c.term ? { color: c.term.color } : undefined}
                >
                  {c.term ? c.term.name : c.lunar}
                </span>
              </button>
            )
          })}
        </div>

        {/* 页脚：回今日 + 当前选中日期 */}
        <div className="mt-3 flex items-center justify-between border-t border-[rgba(233,201,124,.12)] pt-3">
          <button
            onClick={() => {
              setDate(today)
              onClose()
            }}
            className="rounded-full border border-[rgba(233,201,124,.4)] bg-[rgba(233,201,124,.05)] px-3 py-1.5 text-[10.5px] tracking-[1.5px] text-gold/85 transition-colors active:bg-[rgba(233,201,124,.14)]"
          >
            回到今日
          </button>
          <span className="text-[10px] tracking-[1.5px] text-ink/40">
            当前 · {date.getMonth() + 1}月{date.getDate()}日
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export function DatePicker({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,7,14,.8)] px-5"
          onClick={onClose}
        >
          <PickerCard onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
