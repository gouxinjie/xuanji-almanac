import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { findAuspiciousDays, type AuspiciousDay } from '../data/lunar'
import { useCalendarStore } from '../store/useCalendarStore'
import { DayDetail } from '../ui/DayDetail'
import { CalendarIcon, ChevronRight, Sparkle, TermIcon } from '../ui/icons'
import { CloudMotif, GoldTitle, HeroArt } from '../ui/ornaments'
import { AmbientBackdrop } from '../ui/AmbientBackdrop'

const EVENTS = ['嫁娶', '开市', '动土', '出行', '搬移', '祭祀', '求子']
const WINDOWS = [30, 60, 90]
/** 默认展示的吉日条数，其余由「更多」展开 */
const PREVIEW = 6

export function Auspicious() {
  const [event, setEvent] = useState('嫁娶')
  const [windowDays, setWindowDays] = useState(60)
  const [showAll, setShowAll] = useState(false)
  const [today, setToday] = useState(() => new Date())
  /** 是否正在看某一天的详览：在页内切换，不另开路由 */
  const [detailOpen, setDetailOpen] = useState(false)
  const setDate = useCalendarStore((s) => s.setDate)
  const currentDate = useCalendarStore((s) => s.currentDate)
  /** 进详览前的列表滚动位置，返回时复原 */
  const listScroll = useRef(0)

  const openDetail = (d: Date) => {
    listScroll.current = window.scrollY
    setDate(new Date(d))
    setDetailOpen(true)
  }

  // 进详览回到顶部，返回列表时落回原处
  useLayoutEffect(() => {
    if (detailOpen) window.scrollTo({ top: 0 })
    else if (listScroll.current > 0) window.scrollTo({ top: listScroll.current })
  }, [detailOpen])

  // 页面可能长时间挂着，跨天后同步一次基准日期
  useEffect(() => {
    const sync = () => {
      const now = new Date()
      setToday((prev) => (prev.toDateString() === now.toDateString() ? prev : now))
    }
    const timer = window.setInterval(sync, 60_000)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  // 按日期先后排列，吉度作为参考列；跨月不会来回跳
  const results = useMemo(
    () =>
      [...findAuspiciousDays(today, windowDays, event, windowDays)].sort(
        (x, y) => x.date.getTime() - y.date.getTime() || y.score - x.score,
      ),
    [event, windowDays, today],
  )

  const visible = showAll ? results : results.slice(0, PREVIEW)

  const pickEvent = (e: string) => {
    setEvent(e)
    setShowAll(false)
  }

  if (detailOpen) return <DayDetail date={currentDate} onBack={() => setDetailOpen(false)} />

  return (
    <div className="page-shell">
      <AmbientBackdrop />
      <Hero />

      {/* 事项 + 查询范围 */}
      <section aria-label="择日条件" className="select-panel mb-6 px-4 pb-4 pt-4">
        <CloudMotif className="pointer-events-none absolute -right-7 bottom-2 h-[85px] w-[150px] text-[#8c9cc4]/[0.06]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 h-[18px] w-[18px] rounded-tl-[9px] border-l border-t border-gold/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 h-[18px] w-[18px] rounded-br-[9px] border-b border-r border-gold/30"
        />

        <div className="relative">
          <div className="mb-3 flex items-center gap-2">
            <KnotIcon className="h-3.5 w-3.5 text-gold/85" />
            <span className="text-[11.5px] tracking-[3px] text-[#e8d7b1]/90">选择事项</span>
          </div>

          <div role="group" aria-label="择日事项" className="flex flex-wrap gap-2">
            {EVENTS.map((e) => {
              const on = event === e
              return (
                <button
                  key={e}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickEvent(e)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 font-calligraphy text-[13.5px] tracking-[1px] transition-all duration-300 ${
                    on ? 'text-[#f6e0ac]' : 'text-[#e3d9c5]/85'
                  }`}
                  style={
                    on
                      ? {
                          borderColor: 'rgba(233,201,124,.78)',
                          background: 'linear-gradient(180deg,rgba(152,113,52,.55),rgba(58,42,22,.62))',
                          boxShadow:
                            '0 0 18px -4px rgba(233,201,124,.5), inset 0 0 12px rgba(233,201,124,.16)',
                        }
                      : {
                          borderColor: 'rgba(233,201,124,.22)',
                          background: 'rgba(10,16,29,.62)',
                        }
                  }
                >
                  <TermIcon name={e} className={`h-4 w-4 ${on ? 'text-gold' : 'text-gold/70'}`} />
                  {e}
                </button>
              )
            })}
          </div>

          <div className="my-3.5 h-px bg-[linear-gradient(to_right,rgba(233,201,124,.04),rgba(233,201,124,.3),rgba(233,201,124,.04))]" />

          <div className="flex items-center gap-2">
            <CalendarIcon className="h-3.5 w-3.5 text-gold/70" />
            <span className="text-[11.5px] tracking-[2px] text-[#e8d7b1]/85">查询范围</span>

            <div
              role="group"
              aria-label="查询天数"
              className="ml-auto flex items-center gap-[2px] rounded-full border border-[rgba(233,201,124,.24)] bg-[rgba(6,10,20,.72)] p-[3px]"
            >
              {WINDOWS.map((w) => {
                const on = windowDays === w
                return (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setWindowDays(w)
                      setShowAll(false)
                    }}
                    className={`h-[26px] w-[43px] rounded-full text-[11px] tracking-[1px] transition-all duration-300 ${
                      on ? 'text-[#f7e3b4]' : 'text-[#cfc6b4]/65'
                    }`}
                    style={
                      on
                        ? {
                            background: 'linear-gradient(180deg,rgba(164,127,62,.92),rgba(120,90,44,.92))',
                            border: '1px solid rgba(233,201,124,.45)',
                            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.18), 0 0 12px -3px rgba(233,201,124,.5)',
                          }
                        : { border: '1px solid transparent' }
                    }
                  >
                    {w}天
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 结果标题 */}
      <p className="sr-only" role="status">
        未来 {windowDays} 天共 {results.length} 个「{event}」吉日
      </p>
      <div className="mb-3 flex items-center gap-2.5">
        <span className="section-ornament" aria-hidden="true" />
        <h2 className="font-calligraphy text-[16px] tracking-[2px] text-gold">「{event}」吉日</h2>
        <span className="text-[10px] tracking-[1px] text-muted/65">
          未来 {windowDays} 天 · {results.length} 日
        </span>
        <span className="h-px flex-1 bg-[linear-gradient(to_right,rgba(233,201,124,.32),rgba(233,201,124,.05))]" />
        {results.length > PREVIEW && (
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="auspicious-days"
            onClick={() => setShowAll((v) => !v)}
            className="-my-1.5 flex shrink-0 items-center gap-0.5 rounded px-1.5 py-1.5 text-[10px] tracking-[1px] text-[#cfc6b4]/75 transition-colors active:text-gold"
          >
            {showAll ? '收起' : '更多'}
            <ChevronRight
              className={`h-3 w-3 text-gold/50 transition-transform duration-300 ${showAll ? '-rotate-90' : ''}`}
            />
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="panel px-5 py-12 text-center">
          <div className="font-calligraphy text-muted/85 text-sm tracking-[2px]">此范围内未见适宜「{event}」之日</div>
          <div className="text-muted/50 text-[10px] mt-2.5 tracking-[1px]">可扩大查询范围，或另择他事</div>
        </div>
      ) : (
        <div id="auspicious-days" className="space-y-2.5">
          {visible.map((day, i) => (
            <DayCard
              key={day.date.toISOString()}
              day={day}
              index={i}
              onOpen={() => openDetail(day.date)}
            />
          ))}
        </div>
      )}

      <div className="text-muted/55 text-[10px] leading-relaxed mt-6 text-center tracking-[1px]">
        依传统宜忌规则推演 · 仅供民俗文化参考
      </div>
    </div>
  )
}

/* ── 页头 ────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative mb-4 overflow-hidden pb-3 pt-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-3 h-[160px] w-[300px] select-none"
        style={{
          WebkitMaskImage: 'linear-gradient(to right, transparent 2%, rgba(0,0,0,.55) 36%, #000 70%)',
          maskImage: 'linear-gradient(to right, transparent 2%, rgba(0,0,0,.55) 36%, #000 70%)',
        }}
      >
        <HeroArt className="h-full w-full" />
      </div>

      <div className="relative">
        <div className="flex items-start gap-3">
          <GoldTitle className="text-[40px] leading-none tracking-[7px]">择吉</GoldTitle>
          <span
            aria-hidden="true"
            className="mt-1.5 flex h-[31px] w-[24px] flex-col items-center justify-center rounded-[3px] border border-[#b8473a]/80 bg-[#a3352b]/15 font-calligraphy text-[10px] leading-[13px] text-[#d78d7d] shadow-[0_0_12px_rgba(168,58,48,.22)]"
          >
            <span>择</span>
            <span>吉</span>
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <OrnamentArrow />
          <p className="text-[11px] tracking-[3px] text-[#d8cdb6]/85">顺天时 · 趋吉避凶</p>
          <OrnamentArrow flip />
        </div>
      </div>
    </section>
  )
}

/** 页头两侧的描金羽箭 */
function OrnamentArrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 46 8"
      className={`h-2 w-[46px] shrink-0 text-gold/40 ${flip ? 'scale-x-[-1]' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M45 4H7" />
      <path d="m7 4 4.5-2.6M7 4l4.5 2.6" />
      <path d="M1.5 4h2" opacity=".55" />
    </svg>
  )
}

/* ── 吉日卡片 ────────────────────────────────────────────── */

function DayCard({ day, index, onOpen }: { day: AuspiciousDay; index: number; onOpen: () => void }) {
  const strong = day.score >= 90
  const auspicious = day.isHuangDao

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${day.solarM}月${day.solarD}日 周${day.week} ${day.dayGZ}日，吉度 ${day.score}，宜 ${day.yi.slice(0, 6).join('、')}，查看当日详览`}
      className="day-card animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <CloudMotif className="pointer-events-none absolute -bottom-1 -left-3 h-[62px] w-[112px] text-gold/[0.05]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 h-4 w-4 rounded-tl-[8px] border-l border-t border-gold/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-4 w-4 rounded-br-[8px] border-b border-r border-gold/25"
      />

      {/* 日期：月 / 日 / 星期 */}
      <span className="relative z-10 flex w-[56px] shrink-0 flex-col items-center justify-center text-center">
        <span className="text-[10px] tracking-[1px] text-muted/60">{day.solarM}月</span>
        <span
          className={`font-date mt-0.5 text-[30px] leading-none ${strong ? 'text-gold glow-gold' : 'text-[#e7cd94]'}`}
        >
          {day.solarD}
        </span>
        <span className="mt-1 text-[10px] tracking-[1px] text-muted/55">周{day.week}</span>
      </span>

      <span
        aria-hidden="true"
        className="relative z-10 w-px shrink-0 self-stretch"
        style={{
          background:
            'linear-gradient(to bottom, transparent, rgba(233,201,124,.26) 20%, rgba(233,201,124,.26) 80%, transparent)',
        }}
      />

      {/* 干支 + 宜事 */}
      <span className="relative z-10 block min-w-0 flex-1">
        <span className="flex items-baseline gap-2">
          <span className="font-calligraphy text-[16px] leading-none tracking-[1px] text-[#efe3c9]">
            {day.dayGZ}日
          </span>
          <span className="text-[10px] tracking-[0.5px] text-muted/55">{day.monthGZ}月</span>
        </span>
        <span className="mt-2 flex flex-wrap gap-1">
          {day.yi.slice(0, 6).map((y) => (
            <span
              key={y}
              className="rounded-[5px] border border-[rgba(127,212,193,.2)] bg-[rgba(48,92,88,.32)] px-[6px] py-[2.5px] text-[10px] tracking-[1px] text-[#b8d6cc]"
            >
              {y}
            </span>
          ))}
        </span>
      </span>

      {/* 星神 / 吉度 */}
      <span className="relative z-10 flex shrink-0 flex-col items-end justify-between py-0.5 pl-1">
        <span
          className={`flex items-center gap-1 text-[11px] tracking-[1px] ${
            auspicious ? 'text-jade/85' : 'text-muted/70'
          }`}
        >
          <Sparkle className={`h-2.5 w-2.5 ${auspicious ? 'text-gold/45' : 'text-gold/25'}`} />
          {day.tianShen}
        </span>
        <span className={`font-date text-[26px] leading-none ${strong ? 'text-gold' : 'text-[#e7cd94]/90'}`}>
          {day.score}
        </span>
        <span className={`text-[10px] tracking-[1px] ${auspicious ? 'text-[#7fd4c1]/70' : 'text-muted/65'}`}>
          {auspicious ? '吉象' : '平'}
        </span>
      </span>

      <ChevronRight className="relative z-10 h-3.5 w-3.5 shrink-0 self-center text-gold/45" />
    </button>
  )
}

/* ── 装饰件 ──────────────────────────────────────────────── */

/** 选择事项前的盘长结 */
function KnotIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M12 4.4 19.6 12 12 19.6 4.4 12z" strokeLinejoin="round" />
      <path d="M12 8.4 15.6 12 12 15.6 8.4 12z" strokeLinejoin="round" opacity=".8" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}
