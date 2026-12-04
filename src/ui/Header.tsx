import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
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
  const reduceMotion = useReducedMotion()

  // 导航高亮胶囊只保留一个常驻节点，按当前项实测位置滑动，避免切换时整块闪现
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const activeIndex = NAV.findIndex((n) =>
    n.to === '/' ? loc.pathname === '/' : loc.pathname.startsWith(n.to),
  )
  const [pill, setPill] = useState<{ x: number; y: number; width: number; height: number } | null>(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    const link = linkRefs.current[activeIndex]
    if (!nav || !link) return
    const measure = () => {
      const n = nav.getBoundingClientRect()
      const a = link.getBoundingClientRect()
      setPill({ x: a.left - n.left, y: a.top - n.top, width: a.width, height: a.height })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(nav)
    ro.observe(link)
    return () => ro.disconnect()
  }, [activeIndex])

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

      <nav ref={navRef} className="relative flex items-center px-2 mt-3.5">
        {pill && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full"
            initial={false}
            animate={{ x: pill.x, y: pill.y, width: pill.width, height: pill.height }}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36, mass: 0.7 }}
            style={{
              background: 'linear-gradient(180deg, #f6e2b0 0%, #d3ae66 100%)',
              boxShadow: '0 4px 16px -6px rgba(233,201,124,.5), inset 0 1px 0 rgba(255,255,255,.45)',
            }}
          />
        )}
        {NAV.map((n, i) => {
          const active = i === activeIndex
          // 分隔线常驻占位、只淡出，避免切换时出现半截线或位置跳动
          const showDivider = i > 0 && !active && i - 1 !== activeIndex
          return (
            <Fragment key={n.to}>
              {i > 0 && (
                <span
                  aria-hidden
                  className={`w-px h-3 shrink-0 bg-[rgba(233,201,124,.16)] transition-opacity duration-300 ${
                    showDivider ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}
              <div className="flex-1 flex justify-center">
                <Link
                  to={n.to}
                  ref={(el) => {
                    linkRefs.current[i] = el
                  }}
                  aria-current={active ? 'page' : undefined}
                  className="relative flex items-center shrink-0 rounded-full px-3.5 py-[7px] text-[13px] tracking-[2px]"
                >
                  <span
                    className={`flex items-center gap-1 transition-colors duration-300 ease-out ${
                      active ? 'text-[#171004] font-medium' : 'text-ink/72'
                    }`}
                  >
                    {/* 星星常驻占位，只淡入淡出，文字不会横向抖动 */}
                    <Sparkle
                      className={`w-3 h-3 transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-0'}`}
                    />
                    {n.label}
                  </span>
                </Link>
              </div>
            </Fragment>
          )
        })}
      </nav>
    </header>
  )
}
