import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { getAllXiu, getDayAlmanac, getXiuInfo, type XiuInfo } from '../data/lunar'
import { getXiuNote } from '../data/xiuNotes'
import { useCalendarStore } from '../store/useCalendarStore'
import { AmbientBackdrop } from '../ui/AmbientBackdrop'
import { ChevronLeft, ChevronRight, Sparkle } from '../ui/icons'
import { CloudMotif, GoldTitle, HeroArt } from '../ui/ornaments'

/** 四象顺序：东青龙、北玄武、西白虎、南朱雀 */
const GROUPS = [
  { gong: '东', shou: '青龙', rgb: '127,212,193' },
  { gong: '北', shou: '玄武', rgb: '138,164,214' },
  { gong: '西', shou: '白虎', rgb: '214,221,232' },
  { gong: '南', shou: '朱雀', rgb: '223,90,80' },
] as const

/** 方位取色：与 GROUPS 共用一份，避免两处配色各自漂移 */
const TONE = GROUPS.reduce<Record<string, string>>((acc, g) => {
  acc[g.gong] = g.rgb
  return acc
}, {})

/** 宿歌七言八句，每行排两句，便于竖读 */
function songLines(song: string): string[] {
  const clauses = song.replace(/[。.]$/, '').split(/[，,]/).filter(Boolean)
  const lines: string[] = []
  for (let i = 0; i < clauses.length; i += 2) lines.push(clauses.slice(i, i + 2).join('，'))
  return lines
}

export function Xiu() {
  const date = useCalendarStore((s) => s.currentDate)
  const shiftDate = useCalendarStore((s) => s.shiftDate)
  const [selected, setSelected] = useState<XiuInfo | null>(null)

  const xiu = useMemo(() => getXiuInfo(date), [date])
  const a = useMemo(() => getDayAlmanac(date), [date])
  const all = useMemo(() => getAllXiu(), [])

  // 弹层期间锁滚动，Esc 可关
  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKey)

    // 只把 body 的 overflow 置为 hidden 挡不住 iOS Safari 的背景跟手滚动，
    // 所以用固定定位把整页钉住，关闭时按原滚动位置复原
    const y = window.scrollY
    const body = document.body
    const prev = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
    }
    body.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${y}px`
    body.style.left = '0'
    body.style.right = '0'

    return () => {
      document.removeEventListener('keydown', onKey)
      body.style.overflow = prev.overflow
      body.style.position = prev.position
      body.style.top = prev.top
      body.style.left = prev.left
      body.style.right = prev.right
      window.scrollTo(0, y)
    }
  }, [selected])

  return (
    <div className="page-shell">
      <AmbientBackdrop />
      <ArtBackdrop />

      <div className="relative z-10">
        <Hero />
        <Ribbon />
        <XiuCard
          xiu={xiu}
          a={a}
          date={date}
          onPrev={() => shiftDate(-1)}
          onNext={() => shiftDate(1)}
        />

        <section aria-label="二十八宿" className="mt-8">
          <div className="relative mb-3 flex items-center gap-2.5">
            <span className="section-ornament" aria-hidden="true" />
            <h2 className="font-calligraphy text-[21px] tracking-[2px] text-gold">二十八宿</h2>
            <span className="text-[11px] tracking-[1px] text-muted/60">四象 · 七宿</span>
            <span className="h-px flex-1 bg-[linear-gradient(to_right,rgba(233,201,124,.32),rgba(233,201,124,.03))]" />
            <CloudMotif className="pointer-events-none absolute -right-8 -top-4 h-[54px] w-[110px] text-[#8ea2cc]/[0.07]" />
          </div>

          <div className="space-y-3.5">
            {GROUPS.map((g) => {
              const list = all.filter((x) => x.shou === g.shou)
              return (
                <div
                  key={g.shou}
                  className="relative overflow-hidden rounded-[22px] border border-[rgba(233,201,124,.2)] px-3.5 pb-3.5 pt-3.5"
                  style={{
                    background:
                      'radial-gradient(120% 100% at 0% 0%, rgba(36,60,100,.48), rgba(8,15,26,.96) 62%)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,.04), 0 18px 36px -30px rgba(0,0,0,.95)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[5px] rounded-[17px] border border-[rgba(233,201,124,.09)]"
                  />
                  <CloudMotif className="pointer-events-none absolute -right-3 -top-2 h-[52px] w-[104px] text-[#8ea2cc]/[0.05]" />

                  <div className="relative flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-[7px] w-[7px] rotate-45"
                      style={{ background: `rgb(${g.rgb})`, boxShadow: `0 0 8px rgba(${g.rgb},.6)` }}
                    />
                    <h3 className="font-calligraphy text-[18px] tracking-[2px]" style={{ color: `rgb(${g.rgb})` }}>
                      {g.gong}方{g.shou}
                    </h3>
                    <span className="text-[11px] tracking-[1px] text-muted/65">七宿</span>
                    <span
                      className="h-px flex-1"
                      style={{ background: `linear-gradient(to right, rgba(${g.rgb},.3), transparent)` }}
                    />
                  </div>

                  <div className="relative mt-3 grid grid-cols-7 gap-[5px]">
                    {list.map((x) => (
                      <XiuCell
                        key={x.name}
                        info={x}
                        rgb={g.rgb}
                        current={x.name === xiu.name}
                        onOpen={() => setSelected(x)}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-3.5 flex items-center justify-center gap-4 text-[11px] tracking-[1px] text-muted/75">
            <span className="flex items-center gap-1">
              <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-jade" />
              吉宿
            </span>
            <span className="flex items-center gap-1">
              <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-cinnabar" />
              凶宿
            </span>
            <span className="flex items-center gap-1">
              <span aria-hidden="true" className="h-[4px] w-[4px] rotate-45 bg-gold" />
              今日值宿
            </span>
          </div>
        </section>

        <p className="mt-6 text-center text-[11px] leading-relaxed tracking-[1px] text-muted/70">
          宿值依二十八宿逐日轮转 · 仅供民俗文化参考
        </p>
      </div>

      <AnimatePresence>
        {selected && <XiuSheet info={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  )
}

/* ── 页头与背景 ──────────────────────────────────────────── */

/** 夜空山月与楼阁：铺在页头与值宿卡上缘之后，四周渐隐 */
function ArtBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -top-2 right-[-18px] h-[250px] w-[392px]">
      {/* 装饰画的内容铺满整个 viewBox，mask 若在盒子边界处还没淡尽，超出的部分会被盒子
          直接切掉，页头右上角就会出现一块矩形硬边。所以横向、纵向各挂一层渐隐，嵌套相乘，
          保证四边都在盒内透明；不用 mask-composite，省掉浏览器差异。 */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, #000 26%, #000 68%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 26%, #000 68%, transparent 100%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            maskImage: 'linear-gradient(to bottom, #000 0%, #000 42%, transparent 86%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 42%, transparent 86%)',
          }}
        >
          <span className="absolute right-[58px] top-[13px] h-[112px] w-[112px] rounded-full bg-[radial-gradient(circle,rgba(247,233,200,.22),rgba(247,233,200,.04)_55%,transparent_72%)] blur-[8px]" />
          <OrbitRings className="absolute right-[20px] -top-[26px] h-[190px] w-[190px] text-gold/20" />
          <HeroArt className="h-full w-full" />
        </div>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-24"
        style={{
          background:
            'linear-gradient(to top, var(--color-night) 6%, rgba(6,10,22,.6) 46%, transparent 100%)',
        }}
      />
    </div>
  )
}

/** 月轮外圈的细环与刻度 */
function OrbitRings({ className = '' }: { className?: string }) {
  const ticks = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2
    const long = i % 9 === 0
    const r1 = 88
    const r2 = long ? 81 : 84.5
    return {
      x1: 98 + Math.cos(a) * r1,
      y1: 98 + Math.sin(a) * r1,
      x2: 98 + Math.cos(a) * r2,
      y2: 98 + Math.sin(a) * r2,
      long,
    }
  })
  return (
    <svg viewBox="0 0 196 196" className={className} fill="none" aria-hidden="true">
      <circle cx="98" cy="98" r="88" stroke="currentColor" strokeOpacity=".35" strokeWidth=".6" />
      <circle cx="98" cy="98" r="66" stroke="currentColor" strokeOpacity=".18" strokeWidth=".5" strokeDasharray="2 5" />
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke="currentColor"
          strokeOpacity={t.long ? 0.5 : 0.22}
          strokeWidth={t.long ? 0.9 : 0.5}
        />
      ))}
    </svg>
  )
}

function Hero() {
  return (
    <section className="relative pb-1 pt-1">
      <div className="flex items-start gap-3">
        <GoldTitle className="text-[42px] leading-none tracking-[6px]">二十八宿</GoldTitle>
        <span
          aria-hidden="true"
          className="mt-1 flex h-[38px] w-[24px] flex-col items-center justify-center rounded-[3px] border border-[#b8473a]/85 bg-[#a3352b]/18 font-calligraphy text-[11px] leading-[15px] text-[#dd9080] shadow-[0_0_12px_rgba(168,58,48,.25)]"
        >
          <span>星</span>
          <span>象</span>
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="h-px w-5 bg-gradient-to-r from-transparent to-gold/50" />
        <p className="text-[11px] tracking-[3px] text-[#d8cdb6]/85">观天象 · 知吉凶 · 顺天道</p>
        <span className="h-px w-5 bg-gradient-to-l from-transparent to-gold/50" />
      </div>
    </section>
  )
}

/** 页头下的描金横带 */
function Ribbon() {
  return (
    <div className="relative my-3 flex items-center justify-center gap-2.5">
      <span className="h-px max-w-[96px] flex-1 bg-gradient-to-r from-transparent to-gold/40" />
      <span aria-hidden="true" className="h-[4px] w-[4px] rotate-45 bg-gold/60 shadow-[0_0_6px_rgba(233,201,124,.7)]" />
      <p className="whitespace-nowrap font-calligraphy text-[12px] tracking-[3px] text-[#d3c9b5]/90">
        周天列宿 · 值日星神
      </p>
      <span aria-hidden="true" className="h-[4px] w-[4px] rotate-45 bg-gold/60 shadow-[0_0_6px_rgba(233,201,124,.7)]" />
      <span className="h-px max-w-[96px] flex-1 bg-gradient-to-l from-transparent to-gold/40" />
    </div>
  )
}

/* ── 值日星宿卡 ──────────────────────────────────────────── */

function XiuCard({
  xiu,
  a,
  date,
  onPrev,
  onNext,
}: {
  xiu: XiuInfo
  a: ReturnType<typeof getDayAlmanac>
  date: Date
  onPrev: () => void
  onNext: () => void
}) {
  const good = xiu.luck === '吉'
  const note = getXiuNote(xiu.name)

  return (
    <section
      aria-label="值日星宿"
      className="relative overflow-hidden rounded-[22px] border border-[rgba(233,201,124,.3)]"
      style={{
        background:
          'radial-gradient(120% 90% at 88% 0%, rgba(52,78,130,.34), transparent 62%), radial-gradient(80% 60% at 8% 100%, rgba(30,52,88,.3), transparent 70%), linear-gradient(165deg, rgba(20,31,51,.96), rgba(6,11,21,.98))',
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,.06), 0 24px 48px -34px rgba(0,0,0,.95), 0 0 42px -22px rgba(233,201,124,.28)',
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[5px] rounded-[17px] border border-[rgba(233,201,124,.12)]"
      />
      <CloudMotif className="pointer-events-none absolute -bottom-2 -left-8 h-[86px] w-[150px] text-gold/[0.05]" />
      <CloudMotif className="pointer-events-none absolute -right-6 top-0 h-[74px] w-[132px] text-[#8ea2cc]/[0.06]" />

      <div className="relative px-4 pb-5 pt-4">
        <div className="flex items-center gap-2">
          <Sparkle className="h-[15px] w-[15px] text-gold drop-shadow-[0_0_6px_rgba(233,201,124,.65)]" />
          <h2 className="font-calligraphy text-[18px] tracking-[2px] text-gold">值日星宿</h2>
          <span className="ml-auto text-[11.5px] tracking-[2px] text-[#d8c9a6]/70">七曜 · {xiu.zheng}曜</span>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4">
          <RoundArrow dir="prev" onClick={onPrev} />
          <div className="min-w-[160px] text-center">
            <div className="font-calligraphy text-[18px] leading-none tracking-[2px] text-[#f2e6cb]">
              {date.getMonth() + 1}月{date.getDate()}日 · 周{a.week}
            </div>
            <div className="mt-2 text-[11.5px] leading-none tracking-[1.5px] text-muted/65">
              {a.dayGZ}日 · 农历{a.lunarMonthCN}月{a.lunarDay}
            </div>
          </div>
          <RoundArrow dir="next" onClick={onNext} />
        </div>

        <div className="mt-5 flex items-center justify-center gap-6">
          <div className="relative flex h-[124px] w-[124px] shrink-0 items-center justify-center">
            <StarHalo />
            <span className="relative font-calligraphy text-[88px] leading-none text-gold glow-gold">{xiu.name}</span>
          </div>
          <div className="pb-1">
            <div className="font-calligraphy text-[32px] leading-none tracking-[1px] text-gold/95">
              {xiu.zheng}
              {xiu.animal}
            </div>
            <div className="mt-3 text-[11.5px] tracking-[2px] text-[#cfc4ae]/80">
              {xiu.gong}方 · {xiu.shou}
            </div>
            <span
              className={`mt-3 inline-flex rounded-full border px-3 py-[3px] text-[11px] leading-none tracking-[2px] ${
                good
                  ? 'border-[rgba(127,212,193,.5)] text-jade'
                  : 'border-[rgba(223,90,80,.6)] text-cinnabar'
              }`}
            >
              {xiu.luck}宿
            </span>
          </div>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-[14px] border border-[rgba(233,201,124,.18)] bg-[rgba(5,11,20,.55)] px-4 py-4">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[4px] rounded-[10px] border border-[rgba(233,201,124,.08)]"
          />
          <div className="relative">
            {songLines(xiu.song).map((line, i) => (
              <p
                key={i}
                className="text-center font-calligraphy text-[15px] leading-[1.95] tracking-[0.5px] text-[#f1e7d1]"
              >
                {line}
              </p>
            ))}

            <div className="mt-3 flex items-center gap-2" aria-hidden="true">
              <span className="h-px flex-1 bg-[linear-gradient(to_right,transparent,rgba(233,201,124,.3))]" />
              <span className="h-[5px] w-[5px] rotate-45 bg-gold/70 shadow-[0_0_6px_rgba(233,201,124,.7)]" />
              <span className="h-px flex-1 bg-[linear-gradient(to_left,transparent,rgba(233,201,124,.3))]" />
            </div>

            <div className="mt-3 space-y-2">
              <NoteRow label="释义" text={note.note} />
              <NoteRow label="宜" tone="jade" text={note.yi} />
              <NoteRow label="忌" tone="cinnabar" text={note.ji} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** 宿歌下的释义/宜/忌：方形小标签 + 说明文字 */
function NoteRow({
  label,
  text,
  tone = 'gold',
}: {
  label: string
  text: string
  tone?: 'gold' | 'jade' | 'cinnabar'
}) {
  const badge =
    tone === 'jade'
      ? 'border-[rgba(127,212,193,.45)] text-jade'
      : tone === 'cinnabar'
        ? 'border-[rgba(223,90,80,.45)] text-cinnabar'
        : 'border-[rgba(233,201,124,.32)] text-gold/85'
  return (
    <div className="flex items-start gap-2">
      <span
        className={`mt-[1px] min-w-[26px] shrink-0 rounded-[3px] border px-[4px] py-[1px] text-center font-calligraphy text-[11px] leading-[16px] ${badge}`}
      >
        {label}
      </span>
      <p className="flex-1 text-left text-[13.5px] leading-[1.75] tracking-[0.3px] text-[#cfc4ae]">
        {/* 凶宿常无所宜，写成「诸事不宜」比一个「无」字更好读 */}
        {text || (label === '宜' ? '诸事不宜' : '无')}
      </p>
    </div>
  )
}

/** 大宿名后的光晕：双层细环 + 柔光 + 散点 */
function StarHalo() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="absolute left-1/2 top-1/2 h-[112px] w-[112px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(233,201,124,.2),transparent_68%)] blur-[2px]" />
      <span className="absolute left-1/2 top-1/2 h-[106px] w-[106px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(233,201,124,.22)]" />
      <span className="absolute left-1/2 top-1/2 h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[rgba(233,201,124,.16)]" />
      <span className="absolute left-[10px] top-[36px] h-[3px] w-[3px] rounded-full bg-gold/80 shadow-[0_0_6px_rgba(233,201,124,.9)]" />
      <span className="absolute right-[9px] top-[58px] h-[2px] w-[2px] rounded-full bg-[#cfe0ff]/80" />
      <span className="absolute bottom-[18px] left-[38px] h-[2px] w-[2px] rounded-full bg-gold/60" />
    </span>
  )
}

/* ── 宿格与弹层 ──────────────────────────────────────────── */

function XiuCell({
  info,
  rgb,
  current,
  onOpen,
}: {
  info: XiuInfo
  rgb: string
  current: boolean
  onOpen: () => void
}) {
  const good = info.luck === '吉'
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${info.name}${info.zheng}${info.animal}，${info.gong}方${info.shou}，${info.luck}宿，查看详解`}
      className={`relative flex h-[94px] flex-col items-center justify-center rounded-[11px] border transition-colors ${
        current ? 'border-[rgba(233,201,124,.7)]' : 'border-[rgba(233,201,124,.16)]'
      }`}
      style={{
        background: current
          ? 'linear-gradient(180deg, rgba(233,201,124,.16), rgba(8,15,26,.92))'
          : 'linear-gradient(180deg, rgba(17,32,49,.95), rgba(7,14,24,.98))',
        boxShadow: current
          ? '0 0 18px -4px rgba(233,201,124,.45), inset 0 1px 0 rgba(255,255,255,.1)'
          : 'inset 0 1px 0 rgba(255,255,255,.04)',
      }}
    >
      <span
        className="font-calligraphy text-[26px] leading-none"
        style={{ color: `rgb(${rgb})`, textShadow: `0 0 16px rgba(${rgb},.4)` }}
      >
        {info.name}
      </span>
      <span className="mt-2 text-[11px] leading-none tracking-[1px] text-[#cfc6b4]/80">{info.zheng}性</span>
      <span
        aria-hidden="true"
        className={`mt-3 h-[5px] w-[5px] rounded-full ${good ? 'bg-jade' : 'bg-cinnabar'}`}
        style={{ boxShadow: good ? '0 0 7px rgba(127,212,193,.8)' : '0 0 7px rgba(223,90,80,.8)' }}
      />
      {current && (
        <span
          aria-hidden="true"
          className="absolute right-1.5 top-1.5 h-[4px] w-[4px] rotate-45 bg-gold shadow-[0_0_6px_rgba(233,201,124,.9)]"
        />
      )}
    </button>
  )
}

function RoundArrow({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? '前一天' : '后一天'}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(233,201,124,.35)] bg-[rgba(8,14,26,.72)] text-gold/85 shadow-[inset_0_1px_0_rgba(255,255,255,.05)] transition-colors active:bg-[rgba(233,201,124,.14)]"
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}

function XiuSheet({ info, onClose }: { info: XiuInfo; onClose: () => void }) {
  const rgb = TONE[info.gong] ?? '233,201,124'
  const note = getXiuNote(info.name)
  const cardRef = useRef<HTMLDivElement>(null)

  // 打开时把焦点移进弹层，关闭后还给原来那个宿格，键盘/读屏用户不会掉在背景里
  useEffect(() => {
    const prev = document.activeElement
    cardRef.current?.focus()
    return () => {
      if (prev instanceof HTMLElement) prev.focus()
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,7,14,.82)] px-7"
      onClick={onClose}
    >
      <motion.div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${info.name}宿详解`}
        tabIndex={-1}
        initial={{ scale: 0.92, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="fortune-card relative w-full max-w-[340px] overflow-hidden rounded-[20px] border border-[rgba(233,201,124,.4)] px-5 pb-6 pt-7 text-center outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-[15px] border border-[rgba(233,201,124,.12)]"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭"
          className="absolute right-3 top-3 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(233,201,124,.45)] bg-[rgba(8,13,24,.9)] text-gold active:bg-[rgba(233,201,124,.12)]"
        >
          <CloseIcon />
        </button>

        {/* 宿歌放大后卡片变高，矮屏下让正文自己滚，别把「收起」顶出屏幕 */}
        <div className="relative z-10 max-h-[calc(100vh-120px)] overflow-y-auto">
          <div className="text-[11px] tracking-[3px]" style={{ color: `rgba(${rgb},.85)` }}>
            {info.gong}方七宿 · {info.shou}
          </div>

          <div className="mt-2 flex items-end justify-center gap-2">
            <span className="font-calligraphy text-[56px] leading-none text-gold glow-gold">{info.name}</span>
            <span className="pb-1.5 font-calligraphy text-[18px] leading-none text-gold/75">
              {info.zheng}
              {info.animal}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-[3px] text-[11px] leading-none tracking-[2px] ${
                info.luck === '吉'
                  ? 'border-[rgba(127,212,193,.45)] bg-[rgba(127,212,193,.1)] text-jade'
                  : 'border-[rgba(223,90,80,.45)] bg-[rgba(223,90,80,.1)] text-cinnabar'
              }`}
            >
              {info.luck}宿
            </span>
            <span className="text-[11px] tracking-[1.5px] text-muted/75">七曜属{info.zheng}</span>
          </div>

          <div className="mt-5 rounded-[12px] border border-white/[0.06] bg-[rgba(7,11,21,.55)] px-3.5 py-3.5">
            {songLines(info.song).map((line, i) => (
              <p key={i} className="text-center font-calligraphy text-[16px] leading-[1.95] tracking-[0.8px] text-[#f1e7d1]">
                {line}
              </p>
            ))}
            <div className="mt-3 space-y-2 border-t border-white/[0.06] pt-3">
              <NoteRow label="释义" text={note.note} />
              <NoteRow label="宜" tone="jade" text={note.yi} />
              <NoteRow label="忌" tone="cinnabar" text={note.ji} />
            </div>
          </div>

          <p className="mt-4 text-[10.5px] leading-relaxed tracking-[1px] text-muted/65">
            宿歌为民俗旧诀，宜忌随日轮转，仅作文化参考
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mx-auto mt-5 block rounded-full border border-[rgba(233,201,124,.5)] px-7 py-2 font-calligraphy text-[14px] tracking-[3px] text-gold transition-colors active:bg-[rgba(233,201,124,.14)]"
          >
            收 起
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" strokeLinecap="round" />
    </svg>
  )
}
