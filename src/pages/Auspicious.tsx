import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import { findAuspiciousDays, type AuspiciousDay } from '../data/lunar'
import { useCalendarStore } from '../store/useCalendarStore'
import { CalendarIcon, ChevronRight, Sparkle, TermIcon } from '../ui/icons'

const EVENTS = ['嫁娶', '开市', '动土', '出行', '搬移', '祭祀', '求子']
const WINDOWS = [30, 60, 90]
/** 默认展示的吉日条数，其余由「更多」展开 */
const PREVIEW = 6

export function Auspicious() {
  const [event, setEvent] = useState('嫁娶')
  const [windowDays, setWindowDays] = useState(60)
  const [showAll, setShowAll] = useState(false)
  const [today, setToday] = useState(() => new Date())
  const setDate = useCalendarStore((s) => s.setDate)
  const navigate = useNavigate()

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

  return (
    <div className="page-shell">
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
              onOpen={() => {
                setDate(new Date(day.date))
                navigate('/details')
              }}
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

const GOLD_TEXT: CSSProperties = {
  backgroundImage: 'linear-gradient(180deg,#fbeecb 0%,#eccb82 46%,#c69a4d 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  filter: 'drop-shadow(0 0 20px rgba(233,201,124,.32))',
}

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
          <h1 className="gold-text font-calligraphy text-[40px] leading-none tracking-[7px]" style={GOLD_TEXT}>
            择吉
          </h1>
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
      aria-label={`${day.solarM}月${day.solarD}日 周${day.week} ${day.dayGZ}日，吉度 ${day.score}，宜 ${day.yi.slice(0, 6).join('、')}`}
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

/** 祥云纹样，用作面板与卡片底纹 */
function CloudMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 70"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 48c-7 0-12.5-5-12.5-11.2S12.7 25.6 19 25.6c1-7.6 7.5-13.2 15.4-13.2 7.3 0 13.3 4.7 15.3 11.2 6.6-1.4 13.2 3.3 13.2 9.8 0 5.8-4.7 10.4-10.6 10.4H20z" />
      <path d="M72 48c-5.8 0-10.5-4.2-10.5-9.4s4.3-9.3 9.9-9.3c.9-5.6 5.7-9.8 11.6-9.8 6 0 10.9 4.3 11.7 9.9 5.2-.8 10.3 3 10.3 8.1 0 5.9-4.9 10.5-11 10.5H72z" opacity=".85" />
      <path d="M8 60c18-5 36-6.4 55-3.4s33 1.4 49-4.6" strokeDasharray="2 5" opacity=".5" />
    </svg>
  )
}

/** 夜空山月与楼阁剪影 */
function HeroArt({ className = '' }: { className?: string }) {
  const dots = [
    [150, 22, 1],
    [176, 44, 0.8],
    [198, 16, 0.7],
    [220, 36, 1.1],
    [236, 12, 0.8],
    [118, 54, 0.7],
    [258, 88, 0.9],
    [206, 66, 0.6],
    [146, 78, 0.8],
    [330, 40, 0.9],
    [316, 22, 0.7],
  ] as const

  return (
    <svg viewBox="0 0 360 200" className={className} aria-hidden="true" preserveAspectRatio="xMaxYMid slice">
      <defs>
        <radialGradient id="jq-moon">
          <stop offset="0%" stopColor="#f8ebcd" stopOpacity=".95" />
          <stop offset="40%" stopColor="#ecd8ab" stopOpacity=".35" />
          <stop offset="100%" stopColor="#ecd8ab" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jq-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a608c" stopOpacity=".5" />
          <stop offset="100%" stopColor="#131c30" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="jq-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#28395a" stopOpacity=".85" />
          <stop offset="100%" stopColor="#0c1424" stopOpacity=".98" />
        </linearGradient>
        <linearGradient id="jq-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1322" />
          <stop offset="100%" stopColor="#050a14" />
        </linearGradient>
        <linearGradient id="jq-haze" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9db4dd" stopOpacity="0" />
          <stop offset="60%" stopColor="#9db4dd" stopOpacity=".18" />
          <stop offset="100%" stopColor="#9db4dd" stopOpacity="0" />
        </linearGradient>
      </defs>

      {dots.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#e6ecf8" opacity={0.28 + (i % 3) * 0.18} />
      ))}

      {/* 月轮 */}
      <circle cx="268" cy="56" r="66" fill="url(#jq-moon)" />
      <circle cx="268" cy="56" r="27" fill="#f7e9c8" opacity=".42" />
      <circle cx="268" cy="56" r="27" fill="none" stroke="#fbf0d6" strokeOpacity=".55" strokeWidth=".8" />

      {/* 远山 → 中山 → 近山 */}
      <path
        d="M0 148 28 116 54 136 86 92 116 126 146 100 176 132 204 112 234 140 264 118 292 144 324 120 360 142V200H0z"
        fill="url(#jq-far)"
      />
      <path
        d="M0 170 34 142 68 164 104 130 138 160 172 138 208 166 244 144 278 170 314 148 360 172V200H0z"
        fill="url(#jq-mid)"
      />
      <path d="M0 188 42 170 84 188 124 168 166 190 208 174 250 192 296 176 334 192 360 184V200H0z" fill="url(#jq-near)" />

      {/* 山间薄雾 */}
      <rect x="96" y="120" width="180" height="1" fill="url(#jq-haze)" opacity=".7" />
      <rect x="60" y="136" width="150" height="1" fill="url(#jq-haze)" opacity=".5" />

      {/* 楼阁剪影 */}
      <g fill="#04080f">
        <path d="M292 112h30v88h-30z" />
        <path d="M301 88h12v24h-12z" />
        <path d="M305 66h4v22h-4z" />
        <path d="M276 113c7-2 11-6 13-11 3 5 7 8 13 8s10-3 13-8c2 5 6 9 13 11-7 2-16 3-26 3s-19-1-26-3z" />
        <path d="M284 91c5-2 9-5 11-9 2 4 6 6 10 6s8-2 10-6c2 4 6 7 11 9-6 2-13 2-21 2s-15 0-21-2z" />
        <path d="M292 71c4-1 7-4 8-7 2 3 4 5 8 5s6-2 8-5c1 3 4 6 8 7-5 1-10 1-16 1s-11 0-16-1z" />
      </g>
      {/* 阁中灯火 */}
      <rect x="303" y="150" width="6" height="11" fill="#e9c97c" opacity=".45" />
      <rect x="303" y="128" width="6" height="7" fill="#e9c97c" opacity=".3" />

      {/* 花枝 */}
      <g stroke="#c9b79a" strokeOpacity=".25" strokeWidth="1" fill="none">
        <path d="M338 26c6 12 10 26 9 40" />
        <path d="M345 40c4-3 8-4 12-3M342 54c4-2 9-2 13 0M348 68c4-2 9-1 12 1" />
      </g>
      <g fill="#f2dfc2" fillOpacity=".4">
        <circle cx="357" cy="37" r="2.2" />
        <circle cx="355" cy="54" r="2" />
        <circle cx="360" cy="69" r="1.8" />
      </g>
    </svg>
  )
}
