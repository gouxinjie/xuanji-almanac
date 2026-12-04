import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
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

// 胶囊滑动的弹簧手感：想要更绵软就调小 stiffness / 调大 mass，想要更利落则反之
const PILL_SPRING = { type: 'spring', stiffness: 130, damping: 20, mass: 1 } as const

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

  // 高亮层由一个金色胶囊和其内部的暗色文字副本组成：文字反向位移抵消胶囊位移，
  // 于是文字始终停在原位，只有被胶囊覆盖的部分才显暗色——切换时颜色随边缘扫过，而不是整块跳变
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const activeIndex = NAV.findIndex((n) =>
    n.to === '/' ? loc.pathname === '/' : loc.pathname.startsWith(n.to),
  )

  const pillX = useMotionValue(0)
  const pillY = useMotionValue(0)
  const pillW = useMotionValue(0)
  const pillH = useMotionValue(0)
  const inkLeft = useMotionValue(0)
  const inkWidth = useMotionValue(0)
  const inkX = useTransform(() => inkLeft.get() - pillX.get())
  const [measured, setMeasured] = useState(false)
  const measuredOnce = useRef(false)

  useLayoutEffect(() => {
    const nav = navRef.current
    const link = linkRefs.current[activeIndex]
    if (!nav || !link) return
    const spring = reduceMotion ? { duration: 0 } : PILL_SPRING
    const animations: { stop: () => void }[] = []
    let lastKey = ''

    const apply = (snap: boolean) => {
      const navBox = nav.getBoundingClientRect()
      const linkBox = link.getBoundingClientRect()
      const cs = getComputedStyle(nav)
      const padLeft = Number.parseFloat(cs.paddingLeft) || 0
      const padRight = Number.parseFloat(cs.paddingRight) || 0
      inkLeft.set(padLeft)
      inkWidth.set(nav.clientWidth - padLeft - padRight)

      const g = {
        x: linkBox.left - navBox.left,
        y: linkBox.top - navBox.top,
        w: linkBox.width,
        h: linkBox.height,
      }
      const key = `${g.x}|${g.y}|${g.w}|${g.h}`
      // ResizeObserver 首帧回调会带着同样的几何再触发一次，此时不能打断正在跑的补间
      if (!measuredOnce.current) {
        measuredOnce.current = true
        lastKey = key
        pillX.set(g.x)
        pillY.set(g.y)
        pillW.set(g.w)
        pillH.set(g.h)
        setMeasured(true)
        return
      }
      if (key === lastKey) return
      lastKey = key
      if (snap) {
        pillX.set(g.x)
        pillY.set(g.y)
        pillW.set(g.w)
        pillH.set(g.h)
        return
      }
      animations.push(
        animate(pillX, g.x, spring),
        animate(pillY, g.y, spring),
        animate(pillW, g.w, spring),
        animate(pillH, g.h, spring),
      )
    }

    apply(false)
    const ro = new ResizeObserver(() => apply(true))
    ro.observe(nav)
    ro.observe(link)
    return () => {
      ro.disconnect()
      animations.forEach((a) => a.stop())
    }
  }, [activeIndex, reduceMotion, pillX, pillY, pillW, pillH, inkLeft, inkWidth])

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
        {measured && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 overflow-hidden rounded-full"
            style={{
              x: pillX,
              y: pillY,
              width: pillW,
              height: pillH,
              background: 'linear-gradient(180deg, #f6e2b0 0%, #d3ae66 100%)',
              boxShadow: '0 4px 16px -6px rgba(233,201,124,.5), inset 0 1px 0 rgba(255,255,255,.45)',
            }}
          >
            <motion.span
              className="absolute left-0 top-0 flex items-center"
              style={{ x: inkX, width: inkWidth, height: pillH }}
            >
              {NAV.map((n, i) => {
                const active = i === activeIndex
                return (
                  <Fragment key={n.to}>
                    {i > 0 && <span className="w-px h-3 shrink-0" />}
                    <div className="flex-1 flex justify-center">
                      <span className="flex items-center shrink-0 rounded-full px-3.5 py-[7px] text-[13px] tracking-[2px] text-[#171004]">
                        <span className={`flex items-center gap-1 ${active ? 'font-medium' : ''}`}>
                          <Sparkle className="w-3 h-3" />
                          {n.label}
                        </span>
                      </span>
                    </div>
                  </Fragment>
                )
              })}
            </motion.span>
          </motion.span>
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
                  className="flex items-center shrink-0 rounded-full px-3.5 py-[7px] text-[13px] tracking-[2px]"
                >
                  {/* 亮色底层：被胶囊盖住的部分看不见，露出的那截由内部的暗色副本接管 */}
                  <span className={`flex items-center gap-1 text-ink/72 ${active ? 'font-medium' : ''}`}>
                    <Sparkle className="w-3 h-3 opacity-0" />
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
