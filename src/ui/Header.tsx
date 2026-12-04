import { Fragment, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCalendarStore } from '../store/useCalendarStore'
import { DatePicker } from './DatePicker'
import { CalendarIcon, Emblem, Sparkle } from './icons'

const NAV = [
  { to: '/', label: '今日' },
  { to: '/auspicious', label: '择吉' },
  { to: '/xiu', label: '星宿' },
  { to: '/terms', label: '节气' },
  { to: '/bazi', label: '八字' },
]

export function Header() {
  const date = useCalendarStore((s) => s.currentDate)
  const setDate = useCalendarStore((s) => s.setDate)
  const [pickerOpen, setPickerOpen] = useState(false)
  // 组件生命周期内固定「今天」，避免每次渲染读时钟
  const [today] = useState(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  })
  const loc = useLocation()

  const isToday = date.getTime() === today.getTime()
  const dateLabel = isToday ? '今日' : `${date.getMonth() + 1}月${date.getDate()}日`

  return (
    <header className="relative z-30 max-w-[440px] mx-auto pointer-events-auto">
      <div className="flex items-start justify-between px-4 pt-3.5">
        <Link to="/" className="flex items-center gap-2.5">
          <Emblem size={42} />
          <div className="pt-0.5">
            <div className="font-calligraphy text-gold text-[26px] leading-none tracking-[5px]">玄玑历</div>
            <div className="text-[#b6a684]/80 text-[12px] tracking-[2.4px] mt-[3px]">择吉 · 趋时 · 顺天道</div>
          </div>
        </Link>

        <div className="flex items-center gap-1.5">
          {/* 正在看往前后某天时，给一个不打开日历也能一键回今天的入口 */}
          {!isToday && (
            <button
              onClick={() => setDate(today)}
              aria-label={`回到今日 ${today.getMonth() + 1}月${today.getDate()}日`}
              title={`回到今日 · ${today.getMonth() + 1}月${today.getDate()}日`}
              className="flex h-[30px] items-center whitespace-nowrap rounded-full border border-[rgba(233,201,124,.3)] bg-[rgba(233,201,124,.06)] px-2.5 text-[11px] leading-none tracking-[1px] text-gold/85 transition-colors active:bg-[rgba(233,201,124,.15)]"
            >
              回今日
            </button>
          )}

          <button
            onClick={() => setPickerOpen(true)}
            aria-label={`选择日期，当前 ${dateLabel}`}
            aria-haspopup="dialog"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(233,201,124,.34)] bg-[linear-gradient(180deg,rgba(233,201,124,.07),rgba(233,201,124,.02))] px-3 py-1.5 text-[12px] tracking-[2px] text-gold/90 active:bg-[rgba(233,201,124,.12)] transition-colors"
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            {dateLabel}
          </button>
        </div>
      </div>

      <DatePicker open={pickerOpen} onClose={() => setPickerOpen(false)} />

      <nav className="flex items-center px-2 mt-3.5">
        {NAV.map((n, i) => {
          const active = n.to === '/' ? loc.pathname === '/' : loc.pathname.startsWith(n.to)
          const prev = NAV[i - 1]
          const prevActive = prev
            ? prev.to === '/'
              ? loc.pathname === '/'
              : loc.pathname.startsWith(prev.to)
            : false
          // 激活胶囊两侧不画分隔线，避免被压住出现半截线
          const showDivider = i > 0 && !active && !prevActive
          return (
            <Fragment key={n.to}>
              {showDivider && <span className="w-px h-3 bg-[rgba(233,201,124,.16)] shrink-0" />}
              <div className="flex-1 flex justify-center">
                <Link
                  to={n.to}
                  className={`flex items-center gap-1 shrink-0 transition-all ${
                    active
                      ? 'rounded-full px-3.5 py-[7px] text-[13px] tracking-[2px] text-[#171004] font-medium'
                      : 'px-1 py-[7px] text-[13px] tracking-[2px] text-ink/72'
                  }`}
                  style={
                    active
                      ? {
                          background: 'linear-gradient(180deg, #f6e2b0 0%, #d3ae66 100%)',
                          boxShadow: '0 4px 16px -6px rgba(233,201,124,.5), inset 0 1px 0 rgba(255,255,255,.45)',
                        }
                      : undefined
                  }
                >
                  {active && <Sparkle className="w-3 h-3" />}
                  {n.label}
                </Link>
              </div>
            </Fragment>
          )
        })}
      </nav>
    </header>
  )
}
