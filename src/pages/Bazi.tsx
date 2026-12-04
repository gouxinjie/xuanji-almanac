import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { getBazi, type BaziResult } from '../data/lunar'
import { CalendarIcon, ChevronDown, ClockIcon, MoonIcon, SunIcon } from '../ui/icons'
import { AmbientBackdrop } from '../ui/AmbientBackdrop'

const HOURS = [
  { label: '子时 (23-1)', v: 0 }, { label: '丑时 (1-3)', v: 2 },
  { label: '寅时 (3-5)', v: 4 }, { label: '卯时 (5-7)', v: 6 },
  { label: '辰时 (7-9)', v: 8 }, { label: '巳时 (9-11)', v: 10 },
  { label: '午时 (11-13)', v: 12 }, { label: '未时 (13-15)', v: 14 },
  { label: '申时 (15-17)', v: 16 }, { label: '酉时 (17-19)', v: 18 },
  { label: '戌时 (19-21)', v: 20 }, { label: '亥时 (21-23)', v: 22 },
]

const CUR_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: CUR_YEAR - 1900 + 1 }, (_, i) => CUR_YEAR - i)
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)

const GOLD_TEXT: CSSProperties = {
  backgroundImage: 'linear-gradient(180deg,#fbeecb 0%,#eccb82 46%,#c69a4d 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  filter: 'drop-shadow(0 0 18px rgba(233,201,124,.28))',
}

/** 五行展示顺序与配色：金木水火土，缺者置灰 */
const WX_ORDER = ['金', '木', '水', '火', '土']
const WX_STYLE: Record<string, string> = {
  金: 'border-[rgba(220,228,240,.26)] bg-[rgba(146,158,180,.12)] text-[#dee4ef]',
  木: 'border-[rgba(127,212,193,.26)] bg-[rgba(48,92,88,.34)] text-[#b8d6cc]',
  水: 'border-[rgba(138,164,214,.28)] bg-[rgba(46,66,106,.4)] text-[#c2d1ea]',
  火: 'border-[rgba(223,90,80,.26)] bg-[rgba(116,50,42,.34)] text-[#e9b4ab]',
  土: 'border-[rgba(233,201,124,.26)] bg-[rgba(233,201,124,.09)] text-[#e6d3a4]',
}

export function Bazi() {
  const [year, setYear] = useState(CUR_YEAR - 30)
  const [month, setMonth] = useState(6)
  const [day, setDay] = useState(15)
  const [hour, setHour] = useState(10)
  const [calcId, setCalcId] = useState(0)
  const reduceMotion = useReducedMotion()
  // 首屏直接按默认生辰排好盘，与设计稿一致；复用上面的默认值，避免两处魔法数字
  const [result, setResult] = useState<BaziResult>(() =>
    getBazi(new Date(year, month - 1, day, hour, 0, 0)),
  )

  const daysInMonth = new Date(year, month, 0).getDate()
  const dayOptions = useMemo(
    () => Array.from({ length: daysInMonth }, (_, i) => i + 1),
    [daysInMonth],
  )

  const pickYear = (y: number) => {
    setYear(y)
    const max = new Date(y, month, 0).getDate()
    if (day > max) setDay(max)
  }
  const pickMonth = (m: number) => {
    setMonth(m)
    const max = new Date(year, m, 0).getDate()
    if (day > max) setDay(max)
  }

  const doCalc = () => {
    setResult(getBazi(new Date(year, month - 1, day, hour, 0, 0)))
    setCalcId((v) => v + 1)
  }

  const pillars = useMemo(
    () => [
      { label: '年柱', gz: result.year, naYin: result.yearNaYin, wx: result.yearWuXing, shi: result.shiShenGan[0] },
      { label: '月柱', gz: result.month, naYin: result.monthNaYin, wx: result.monthWuXing, shi: result.shiShenGan[1] },
      { label: '日柱', gz: result.day, naYin: result.dayNaYin, wx: result.dayWuXing, shi: '日主' },
      { label: '时柱', gz: result.time, naYin: result.timeNaYin, wx: result.timeWuXing, shi: result.shiShenGan[3] },
    ],
    [result],
  )

  // 年干甲丙戊庚壬为阳年，乙丁己辛癸为阴年
  const yinYang = '甲丙戊庚壬'.includes(result.year[0]) ? '阳年' : '阴年'

  // 日主：日干五行 + 阴阳，如「癸水 · 阴」
  const dayMasterWx = result.dayWuXing[0]
  const dayMasterYinYang = '甲丙戊庚壬'.includes(result.dayMaster) ? '阳' : '阴'

  // 四柱八字五行个数（四天干 + 四地支，共 8 字）
  const wxCounts = useMemo(() => {
    const counts: Record<string, number> = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 }
    for (const wx of [result.yearWuXing, result.monthWuXing, result.dayWuXing, result.timeWuXing]) {
      for (const ch of wx) if (ch in counts) counts[ch] += 1
    }
    return counts
  }, [result])

  return (
    <div className="page-shell">
      <AmbientBackdrop />
      <div className="page-head relative">
        <h1 className="gold-text" style={GOLD_TEXT}>八字排盘</h1>
        <p>生辰四柱 · 五行纳音</p>
        <RidgeLine className="pointer-events-none absolute bottom-1 right-0 h-6 w-[92px] text-[#8fa3c4]/30" />
      </div>

      {/* 生辰录入 */}
      <section aria-label="生辰录入" className="select-panel relative mb-1 px-3.5 pb-5 pt-4">
        <CloudBand className="pointer-events-none absolute -bottom-2 -left-3 h-[62px] w-[104px] text-gold/[0.12]" />
        <CloudBand
          flip
          className="pointer-events-none absolute -bottom-2 -right-3 h-[62px] w-[104px] text-gold/[0.12]"
        />
        <Corners />

        <div className="relative">
          <div className="flex items-stretch divide-x divide-[rgba(233,201,124,.14)]">
            <NumSelect
              icon={<CalendarIcon className="h-3.5 w-3.5" />}
              label="出生年"
              ariaLabel="出生年"
              value={year}
              options={YEARS}
              onChange={pickYear}
            />
            <NumSelect
              icon={<MoonIcon className="h-3.5 w-3.5" />}
              label="月"
              ariaLabel="出生月"
              value={month}
              options={MONTHS}
              onChange={pickMonth}
            />
            <NumSelect
              icon={<SunIcon className="h-3.5 w-3.5" />}
              label="日"
              ariaLabel="出生日"
              value={day}
              options={dayOptions}
              onChange={setDay}
            />
          </div>

          <div className="mt-4 block">
            <span className="flex items-center gap-1.5 text-[11.5px] tracking-[2px] text-[#e3d7bd]/85">
              <ClockIcon className="h-3.5 w-3.5 text-gold/80" />
              出生时辰
            </span>
            <GoldSelect
              ariaLabel="出生时辰"
              value={hour}
              options={HOURS}
              onChange={setHour}
              bordered
              className="mt-2"
              triggerClass="h-[46px] rounded-[13px] bg-[rgba(6,10,20,.5)] px-3.5 pr-10 text-[15px] tracking-[1px] text-[#f0e3c6]"
              chevronClass="right-3.5 h-4 w-4"
            />
          </div>

          <button
            type="button"
            onClick={doCalc}
            className="relative mx-auto mt-4 flex h-[46px] w-[46%] items-center justify-center gap-1.5 overflow-hidden rounded-full active:scale-[.992] transition-transform"
            style={{
              background: 'linear-gradient(180deg,#f8e6b6 0%,#e7c886 42%,#c9a257 100%)',
              border: '1px solid rgba(255,240,205,.6)',
              boxShadow:
                '0 0 34px -6px rgba(233,201,124,.55), 0 12px 24px -18px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.6), inset 0 -10px 18px -12px rgba(90,60,10,.6)',
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-7 top-0 h-1/2 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,.32),transparent)]"
            />
            <TaijiMark className="relative h-5 w-5 text-[#241705]" />
            <span className="relative font-calligraphy text-[17px] tracking-[5px] text-[#241705]">排盘</span>
          </button>
        </div>
      </section>

      <motion.div
        key={calcId}
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.4, ease: 'easeOut' }}
      >
        {/* 四柱标题 */}
        <div className="mb-3 mt-6 flex items-center gap-2.5">
          <span className="section-ornament" aria-hidden="true" />
          <h2 className="font-calligraphy text-[17px] tracking-[2px] text-gold">四柱</h2>
          <span className="text-[11px] tracking-[2px] text-muted/55">{yinYang}</span>
          <span className="h-px flex-1 bg-[linear-gradient(to_right,rgba(233,201,124,.42),rgba(233,201,124,.1))]" />
          <RidgeLine className="h-6 w-[70px] shrink-0 text-[#8fa3c4]/35" />
        </div>

        {/* 四柱 */}
        <div className="grid grid-cols-4 gap-2.5">
          {pillars.map((p) => (
            <div key={p.label} className="pillar-card">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1 top-1 h-3.5 w-3.5 rounded-tl-[7px] border-l border-t border-gold/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-1 h-3 w-3 rounded-br-[6px] border-b border-r border-gold/25"
              />

              <span className="relative rounded-full border border-[rgba(233,201,124,.24)] bg-[rgba(233,201,124,.04)] px-3 py-[3px] text-[10px] tracking-[2px] text-[#cfc8b8]">
                {p.label}
              </span>

              <div className="gold-text relative mt-2 font-calligraphy text-[29px] leading-[1.12] tracking-[2px]" style={GOLD_TEXT}>
                <span className="block">{p.gz[0]}</span>
                <span className="block">{p.gz[1]}</span>
              </div>

              <span className="my-2 h-px w-full bg-[linear-gradient(to_right,transparent,rgba(233,201,124,.24),transparent)]" />

              <span className="text-[11px] tracking-[1.5px] text-[#e2d7c1]">{p.wx}</span>
              <span className="mt-0.5 text-[10px] tracking-[1px] text-muted/55">{p.naYin}</span>
              <span className="mt-2 rounded-md border border-[rgba(127,212,193,.24)] bg-[rgba(48,92,88,.34)] px-[7px] py-[2px] text-[10px] tracking-[1px] text-[#b8d6cc]">
                {p.shi}
              </span>
            </div>
          ))}
        </div>

        {/* 命盘概览 */}
        <section className="select-panel relative mt-5 overflow-hidden px-4 pb-2 pt-3.5">
          <RidgeArt className="pointer-events-none absolute -right-1 top-0 h-[60px] w-[150px] select-none" />
          <CloudBand className="pointer-events-none absolute -bottom-3 -left-4 h-[58px] w-[96px] text-gold/[0.09]" />
          <Corners />

          <div className="relative flex items-center gap-2">
            <TaijiMark className="h-4 w-4 text-gold" />
            <h2 className="font-calligraphy text-[15px] tracking-[2px] text-gold">命盘概览</h2>
            <span className="h-px flex-1 bg-[linear-gradient(to_right,rgba(233,201,124,.34),rgba(233,201,124,.04))]" />
          </div>

          <div className="relative">
            <div className="flex items-center justify-between gap-3 py-3">
              <span className="shrink-0 font-calligraphy text-[14.5px] tracking-[2px] text-[#ded3bd]">日主</span>
              <span className="flex items-baseline gap-1.5">
                <span className="gold-text font-calligraphy text-[18px] tracking-[2px]" style={GOLD_TEXT}>
                  {result.dayMaster}
                </span>
                <span className="font-calligraphy text-[11.5px] tracking-[1.5px] text-[#ded3bd]/75">
                  {dayMasterWx} · {dayMasterYinYang}
                </span>
              </span>
            </div>
            <div className="h-px bg-[rgba(233,201,124,.1)]" />
            <div className="flex items-center justify-between gap-4 py-3">
              <span className="shrink-0 font-calligraphy text-[14.5px] tracking-[2px] text-[#ded3bd]">十神</span>
              <span className="text-right text-[12px] tracking-[1.5px] text-[#eadcb8]/90">
                {result.shiShenGan.filter((s) => s !== '日主').join(' · ')}
              </span>
            </div>
            <div className="h-px bg-[rgba(233,201,124,.1)]" />
            <div className="flex items-center justify-between gap-3 py-3">
              <span className="shrink-0 font-calligraphy text-[14.5px] tracking-[2px] text-[#ded3bd]">五行</span>
              <span className="flex flex-wrap justify-end gap-1.5">
                {WX_ORDER.map((name) => (
                  <span
                    key={name}
                    className={`flex items-center gap-1 rounded-md border px-[7px] py-[2px] text-[10.5px] tracking-[1px] ${
                      wxCounts[name] ? WX_STYLE[name] : 'border-[rgba(233,201,124,.12)] text-muted/40'
                    }`}
                  >
                    {name}
                    <span className="font-date text-[11px]">{wxCounts[name]}</span>
                  </span>
                ))}
              </span>
            </div>
            <div className="h-px bg-[rgba(233,201,124,.1)]" />
            <div className="flex items-start justify-between gap-3 py-3">
              <span className="font-calligraphy text-[14.5px] tracking-[2px] text-[#ded3bd]">生肖</span>
              <span className="flex flex-col items-end">
                <span className="font-calligraphy text-[15px] tracking-[2px] text-[#eadcb8]">属{result.animal}</span>
                {result.beforeLiChun && (
                  <span className="mt-1 text-[10px] tracking-[1px] text-muted/55">
                    生于立春（{result.liChunDate}）前 · 仍属{result.year}年
                  </span>
                )}
              </span>
            </div>
          </div>
        </section>

        <div className="text-muted/40 text-[10px] leading-relaxed mt-6 text-center tracking-[1px]">
          依传统历法规则排定 · 仅供民俗文化参考
        </div>
      </motion.div>

      <p className="sr-only" role="status">
        已排盘：{result.year}年 {result.month}月 {result.day}日 {result.time}时，日主 {result.dayMaster}
        {result.beforeLiChun ? `，生于立春前，生肖仍属${result.year}年` : ''}
      </p>
    </div>
  )
}

/* ── 录入控件 ────────────────────────────────────────────── */

function NumSelect({
  icon,
  label,
  ariaLabel,
  value,
  options,
  onChange,
}: {
  icon: ReactNode
  label: string
  ariaLabel: string
  value: number
  options: number[]
  onChange: (n: number) => void
}) {
  const opts = useMemo(() => options.map((o) => ({ v: o, label: String(o) })), [options])

  return (
    <div className="min-w-0 flex-1 px-2 first:pl-0 last:pr-0">
      <span className="flex items-center justify-center gap-1.5 text-[11px] tracking-[2px] text-[#e3d7bd]/85">
        <span className="text-gold/80">{icon}</span>
        {label}
      </span>
      <GoldSelect
        ariaLabel={ariaLabel}
        value={value}
        options={opts}
        onChange={onChange}
        align="center"
        className="mt-2"
        triggerClass="h-[42px] justify-center rounded-[10px] bg-[rgba(6,10,20,.42)] pl-2 pr-5 font-date text-[21px] tracking-[1px] text-[#f2e4c6]"
      />
    </div>
  )
}

type GoldOption = { v: number; label: string }

type MenuPos = {
  left: number
  width: number
  maxHeight: number
  top?: number
  bottom?: number
}

/**
 * 自绘下拉。原生 <option> 由系统绘制，深色页面里会变成白底浅字 + 蓝色高亮条；
 * 这里用 portal 固定定位重做列表，既贴合描金风格，也不会被父级 overflow:hidden 裁掉。
 */
function GoldSelect({
  ariaLabel,
  value,
  options,
  onChange,
  bordered = false,
  className = '',
  triggerClass,
  chevronClass = 'right-1.5 h-3.5 w-3.5',
  align = 'left',
}: {
  ariaLabel: string
  value: number
  options: GoldOption[]
  onChange: (n: number) => void
  bordered?: boolean
  className?: string
  triggerClass: string
  chevronClass?: string
  align?: 'left' | 'center'
}) {
  const [open, setOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)
  const [pos, setPos] = useState<MenuPos | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const typeBuf = useRef({ text: '', at: 0 })
  const menuId = useId()
  const reduceMotion = useReducedMotion()

  const selectedIdx = Math.max(0, options.findIndex((o) => o.v === value))
  const selected = options[selectedIdx]

  // 以触发器为锚点计算弹层位置：下方放不下就翻到上方
  const place = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const gap = 6
    const margin = 10
    const vw = window.innerWidth
    const vh = window.innerHeight
    const width = Math.min(Math.max(r.width, 112), vw - margin * 2)
    const left = Math.min(Math.max(r.left, margin), vw - width - margin)
    const spaceBelow = vh - r.bottom - gap - margin
    const below = spaceBelow >= 160 || r.top < vh * 0.4

    setPos({
      left,
      width,
      maxHeight: Math.max(120, Math.min(300, below ? spaceBelow : r.top - gap - margin)),
      ...(below ? { top: r.bottom + gap } : { bottom: vh - r.top + gap }),
    })
  }, [])

  const openMenu = () => {
    place()
    setActiveIdx(selectedIdx)
    setOpen(true)
  }

  // 打开后把当前选中项滚到列表中部
  useLayoutEffect(() => {
    if (!open) return
    const menu = menuRef.current
    const item = menu?.querySelector<HTMLElement>(`[data-idx="${selectedIdx}"]`)
    if (menu && item) {
      menu.scrollTop = Math.max(0, item.offsetTop - menu.clientHeight / 2 + item.offsetHeight / 2)
    }
  }, [open, selectedIdx])

  // 点击外部关闭
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (triggerRef.current?.contains(t) || menuRef.current?.contains(t)) return
      setOpen(false)
    }
    document.addEventListener('pointerdown', onDown, true)
    return () => document.removeEventListener('pointerdown', onDown, true)
  }, [open])

  // 页面滚动/窗口缩放时跟随锚点
  useEffect(() => {
    if (!open) return
    const onScroll = (e: Event) => {
      const menu = menuRef.current
      if (menu && e.target instanceof Node && menu.contains(e.target)) return
      place()
    }
    const onResize = () => place()
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onResize)
    }
  }, [open, place])

  const reveal = (idx: number) => {
    const menu = menuRef.current
    const item = menu?.querySelector<HTMLElement>(`[data-idx="${idx}"]`)
    if (!menu || !item) return
    const top = item.offsetTop
    const bottom = top + item.offsetHeight
    if (top < menu.scrollTop) menu.scrollTop = top
    else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight
  }

  const pick = (idx: number) => {
    setActiveIdx(idx)
    reveal(idx)
  }

  const move = (dir: number) => pick((activeIdx + dir + options.length) % options.length)

  const commit = (idx: number) => {
    const opt = options[idx]
    if (opt && opt.v !== value) onChange(opt.v)
    setOpen(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  // 键入数字/文字快速定位（年份列表很长时有用）
  const typeahead = (key: string) => {
    const now = Date.now()
    const text = now - typeBuf.current.at > 800 ? key : typeBuf.current.text + key
    typeBuf.current = { text, at: now }
    const hit = options.findIndex((o) => o.label.startsWith(text))
    if (hit >= 0) pick(hit)
  }

  const onTriggerKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        openMenu()
      }
      return
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault()
        setOpen(false)
        break
      case 'Tab':
        setOpen(false)
        break
      case 'ArrowDown':
        e.preventDefault()
        move(1)
        break
      case 'ArrowUp':
        e.preventDefault()
        move(-1)
        break
      case 'PageDown':
        e.preventDefault()
        pick(Math.min(options.length - 1, activeIdx + 10))
        break
      case 'PageUp':
        e.preventDefault()
        pick(Math.max(0, activeIdx - 10))
        break
      case 'Home':
        e.preventDefault()
        pick(0)
        break
      case 'End':
        e.preventDefault()
        pick(options.length - 1)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        commit(activeIdx)
        break
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) typeahead(e.key)
    }
  }

  const menu = (
    <AnimatePresence>
      {open && pos && (
        <motion.div
          key="menu"
          ref={menuRef}
          id={menuId}
          role="listbox"
          aria-label={ariaLabel}
          initial={reduceMotion ? false : { opacity: 0, y: pos.bottom == null ? -6 : 6, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: pos.bottom == null ? -6 : 6, scale: 0.985 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            left: pos.left,
            width: pos.width,
            maxHeight: pos.maxHeight,
            top: pos.top,
            bottom: pos.bottom,
            transformOrigin: pos.bottom == null ? 'top center' : 'bottom center',
          }}
          className="gold-scroll z-[60] overflow-y-auto overscroll-contain rounded-[14px] border border-[rgba(233,201,124,.34)] bg-[radial-gradient(120%_90%_at_100%_0%,rgba(64,92,150,.22),transparent_62%),linear-gradient(165deg,rgba(21,30,50,.98),rgba(7,11,21,.99))] p-1.5 shadow-[0_26px_52px_-20px_rgba(0,0,0,.92),inset_0_1px_0_rgba(255,255,255,.06)] outline-none"
        >
          {options.map((o, i) => {
            const isSel = o.v === value
            const isActive = i === activeIdx
            return (
              <div
                key={o.v}
                id={`${menuId}-opt-${i}`}
                data-idx={i}
                role="option"
                aria-selected={isSel}
                onPointerEnter={() => setActiveIdx(i)}
                onClick={() => commit(i)}
                className={`relative flex cursor-pointer select-none items-center rounded-[9px] px-3 py-[9px] tracking-[1px] transition-colors ${
                  align === 'center' ? 'justify-center font-date text-[17px]' : 'justify-start text-[14.5px]'
                } ${
                  isSel
                    ? 'bg-[linear-gradient(90deg,rgba(233,201,124,.24),rgba(233,201,124,.08))] text-[#fbeecb]'
                    : isActive
                      ? 'bg-[rgba(233,201,124,.1)] text-[#f4e7cd]'
                      : 'text-[#d8ceb9]'
                }`}
              >
                {o.label}
                {isSel && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 bg-gold/80 shadow-[0_0_6px_rgba(233,201,124,.6)]"
                  />
                )}
              </div>
            )
          })}
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-activedescendant={open ? `${menuId}-opt-${activeIdx}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onTriggerKeyDown}
        className={`relative flex w-full items-center border outline-none transition-colors ${triggerClass} ${
          open
            ? 'border-[rgba(233,201,124,.62)] shadow-[0_0_0_1px_rgba(233,201,124,.3)]'
            : bordered
              ? 'border-[rgba(233,201,124,.28)] hover:border-[rgba(233,201,124,.44)] focus-visible:border-[rgba(233,201,124,.6)]'
              : 'border-transparent hover:bg-[rgba(233,201,124,.05)] focus-visible:border-[rgba(233,201,124,.45)]'
        } ${className}`}
      >
        <span className="min-w-0 truncate">{selected?.label ?? ''}</span>
        <ChevronDown
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-gold/65 transition-transform duration-200 ${chevronClass} ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {createPortal(menu, document.body)}
    </>
  )
}

/* ── 装饰件 ──────────────────────────────────────────────── */

function Corners() {
  const cls = 'pointer-events-none absolute h-[18px] w-[18px] border-gold/40'
  return (
    <>
      <span aria-hidden="true" className={`${cls} left-1.5 top-1.5 rounded-tl-[9px] border-l border-t`} />
      <span aria-hidden="true" className={`${cls} right-1.5 top-1.5 rounded-tr-[9px] border-r border-t`} />
      <span aria-hidden="true" className={`${cls} bottom-1.5 left-1.5 rounded-bl-[9px] border-b border-l`} />
      <span aria-hidden="true" className={`${cls} bottom-1.5 right-1.5 rounded-br-[9px] border-r border-b`} />
    </>
  )
}

function TaijiMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <circle cx="12" cy="12" r="9.4" />
      <path d="M12 2.6a4.7 4.7 0 0 1 0 9.4 4.7 4.7 0 0 0 0 9.4" />
      <circle cx="12" cy="7.3" r="1.35" fill="currentColor" stroke="none" />
      <circle cx="12" cy="16.7" r="1.35" />
    </svg>
  )
}

/** 横向祥云，铺在录盘面板底部 */
function CloudBand({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 40"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 30c-3 0-5-2.2-5-5s2.2-5 5-5c.4-4 3.8-7 7.8-7 3.7 0 6.8 2.5 7.7 5.9 3.4-.7 6.8 1.7 6.8 5.2 0 3-2.5 5.5-5.5 5.5H6z" />
      <path d="M40 31c-2.6 0-4.6-2-4.6-4.4s2-4.4 4.6-4.4c.4-3.5 3.3-6.1 6.8-6.1s6.3 2.6 6.7 6c3-.6 5.9 1.5 5.9 4.5 0 2.6-2.2 4.8-4.8 4.8H40z" opacity=".8" />
      <path d="M12 37c14-4 28-4.6 42-2.2s26 1 38-3.4" strokeDasharray="2 5" opacity=".5" />
    </svg>
  )
}

/** 四柱标题右侧的远山线稿 */
function RidgeLine({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 30 22 12 32 22 46 6 60 24 72 16 86 28 102 10 118 30" />
      <path d="M66 22c3-2 6-2 9 0 2-1.4 4.4-1.4 6.4 0" opacity=".6" />
    </svg>
  )
}

/** 纳音卡右上角的群山 */
function RidgeArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 80"
      className={className}
      preserveAspectRatio="xMaxYMax meet"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
        maskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
      }}
      aria-hidden="true"
    >
      <path d="M0 78 34 40 58 62 88 26 112 58 138 38 160 60 178 44V80H0z" fill="#22334f" opacity=".55" />
      <path d="M40 78 78 46 102 66 130 44 152 66 178 54V80H40z" fill="#16233a" opacity=".85" />
      <path d="M96 56c6-4 12-4 18-1 4-3 9-3 13 0" stroke="#8fa3c4" strokeOpacity=".28" fill="none" strokeWidth="1" />
    </svg>
  )
}
