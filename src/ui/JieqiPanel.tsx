import { useMemo } from 'react'
import { SOLAR_TERMS, termByIndex, termOrdinal } from '../data/solarTerms'
import { getJieqiState, getYearJieqi } from '../data/lunar'
import { useCalendarStore } from '../store/useCalendarStore'
import { ClockIcon, SeasonArt, TermGlyph } from './glyphs'

const VERSE: Record<string, string> = {
  春: '春生万物，草木初萌',
  夏: '夏长万物，暑气渐盛',
  秋: '秋收万物，凉风有信',
  冬: '冬藏万物，万象更新',
}

// 卡面底色随季节微妙偏色，让花枝与底色同调
const SEASON_BG: Record<string, string> = {
  春: 'linear-gradient(132deg, #26394a 0%, #1b2b3f 42%, #0b1622 100%)',
  夏: 'linear-gradient(132deg, #203a46 0%, #182b3c 42%, #0a1522 100%)',
  秋: 'linear-gradient(132deg, #2f3444 0%, #232b3c 42%, #0c1420 100%)',
  冬: 'linear-gradient(132deg, #243657 0%, #1a2942 42%, #0b1526 100%)',
}

function fmtTime(d: Date) {
  const p = (n: number) => (n < 10 ? '0' + n : '' + n)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 ${p(d.getHours())}:${p(d.getMinutes())}`
}

export function JieqiPanel() {
  const date = useCalendarStore((s) => s.currentDate)
  const selectedTerm = useCalendarStore((s) => s.selectedTerm)
  const selectTerm = useCalendarStore((s) => s.selectTerm)

  const jq = useMemo(() => getJieqiState(date), [date])
  const currentIdx = jq.current.info?.index ?? 20
  const activeIdx = selectedTerm ?? currentIdx
  const info = SOLAR_TERMS[activeIdx]
  const curTime = jq.current.time
  const curNextName = jq.next.name
  const curNextIdx = jq.next.info?.index ?? currentIdx + 1
  const curDays = jq.daysLeft

  // 选中往期节气时，交节时间与倒计时跟随该节气本身
  const detail = useMemo(() => {
    if (activeIdx === currentIdx)
      return { time: curTime, nextName: curNextName, nextIdx: curNextIdx, days: curDays }
    const y = date.getFullYear()
    const list = [...getYearJieqi(y - 1), ...getYearJieqi(y), ...getYearJieqi(y + 1)]
    // 同一节气在三年区间里各出现一次，取离当前日期最近的一次
    const hit = list
      .filter((m) => m.info?.index === activeIdx)
      .sort((a, b) => Math.abs(a.time.getTime() - date.getTime()) - Math.abs(b.time.getTime() - date.getTime()))[0]
    const nxt = hit ? list[list.indexOf(hit) + 1] : undefined
    if (!hit || !nxt) return { time: curTime, nextName: curNextName, nextIdx: curNextIdx, days: curDays }
    return {
      time: hit.time,
      nextName: nxt.name,
      nextIdx: nxt.info?.index ?? activeIdx + 1,
      days: Math.max(0, Math.round((nxt.time.getTime() - hit.time.getTime()) / 86400000)),
    }
  }, [activeIdx, currentIdx, curTime, curNextName, curNextIdx, curDays, date])

  const upcoming = Array.from({ length: 6 }, (_, i) => termByIndex(currentIdx + 1 + i))

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2 mb-3.5">
        <span className="section-ornament" />
        <span className="font-calligraphy text-gold text-[16px] tracking-[3px]">二十四节气</span>
        <span className="text-gold/35 text-[10px]">·</span>
        <span className="font-calligraphy text-gold/85 text-[13px] tracking-[2px]">{info.name}</span>
        <span className="flex-1 h-px bg-gradient-to-r from-[rgba(233,201,124,.22)] to-transparent" />
        <span className="text-[9px] tracking-[1px] text-[rgba(210,195,164,.42)] whitespace-nowrap">
          {VERSE[info.season]}
        </span>
      </div>

      {/* 当期节气卡 */}
      <div className="relative overflow-hidden rounded-[18px] border border-[rgba(233,201,124,.16)] shadow-[0_20px_44px_-30px_rgba(0,0,0,1)]">
        <div
          className="absolute inset-0"
          style={{ background: SEASON_BG[info.season] ?? SEASON_BG.冬 }}
        />
        <div className="absolute -right-16 -top-24 w-[260px] h-[260px] rounded-full border border-[rgba(233,201,124,.1)]" />
        <div className="absolute -right-28 -top-36 w-[380px] h-[380px] rounded-full border border-[rgba(233,201,124,.05)]" />
        <div
          className="absolute right-0 bottom-0 top-0 w-[62%] pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to right, transparent 2%, rgba(0,0,0,.5) 32%, #000 62%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 2%, rgba(0,0,0,.5) 32%, #000 62%)',
          }}
        >
          <SeasonArt season={info.season} className="w-full h-full opacity-95" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[rgba(8,13,24,.6)] to-transparent" />
        {/* 右上压暗，保证交节时间压在花枝上仍清晰 */}
        <div
          className="absolute right-0 top-0 h-20 w-[64%] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 92% 0%, rgba(7,13,24,.88) 0%, rgba(7,13,24,.5) 42%, rgba(7,13,24,0) 74%)',
          }}
        />

        <div className="relative px-4 pt-3.5 pb-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full border border-[rgba(127,212,193,.32)] bg-[rgba(127,212,193,.06)] px-2.5 py-[3px] text-[10px] tracking-[2px] text-[#a8cfc0]">
              {info.season}·季
            </span>
            <span
              className="flex items-center gap-1.5 whitespace-nowrap text-[11px] text-ink/80 tracking-[.5px] [text-shadow:0_1px_5px_rgba(4,9,18,.95)]"
              title={`${info.name}交节时刻（以历表排算的交气瞬间）`}
            >
              <ClockIcon className="w-3 h-3 text-ink/55" />
              <span className="text-[9.5px] tracking-[1px] text-ink/45">交节时刻</span>
              {fmtTime(detail.time)}
            </span>
          </div>

          <div className="flex items-end gap-3.5 mt-2.5">
            <span className="font-calligraphy text-gold text-[40px] leading-[1.05] tracking-[6px] glow-gold">
              {info.name}
            </span>
            <span className="text-[12px] text-ink/45 tracking-[1px] mb-[7px]">{info.pinyin}</span>
          </div>

          <div className="text-[11px] text-ink/70 tracking-[1px] mt-1.5">
            太阳黄经 {info.degree}° · 第 {termOrdinal(info.index)} 个节气
          </div>

          <div className="inline-flex items-center gap-1.5 mt-3 rounded-full border border-[rgba(127,212,193,.26)] bg-[rgba(127,212,193,.05)] px-3 py-[5px] text-[11.5px] tracking-[1px] text-[#9fd0bb]">
            <TermGlyph index={detail.nextIdx} className="w-3.5 h-3.5 text-[#9fd0bb]" />
            距 {detail.nextName}
            <span className="font-calligraphy text-[14px] leading-none text-[#c7e5d6]">{detail.days}</span>
            天
          </div>
        </div>
      </div>

      {/* 接下来六气 */}
      <div className="grid grid-cols-6 gap-1.5 mt-2.5">
        {upcoming.map((t) => {
          const on = t.index === activeIdx
          return (
            <button
              key={t.name}
              type="button"
              aria-pressed={on}
              onClick={() => selectTerm(on ? null : t.index)}
              className={`group flex flex-col items-center rounded-[13px] border pt-3 pb-2.5 transition-all duration-300 ${
                on
                  ? 'border-[rgba(233,201,124,.55)] shadow-[0_0_20px_-8px_rgba(233,201,124,.55),inset_0_1px_0_rgba(255,255,255,.08)]'
                  : 'border-[rgba(233,201,124,.14)] shadow-[inset_0_1px_0_rgba(255,255,255,.03)] active:scale-[.97]'
              }`}
              style={{
                background: on
                  ? 'linear-gradient(180deg, rgba(233,201,124,.14), rgba(233,201,124,.02))'
                  : 'linear-gradient(180deg, rgba(26,37,58,.8), rgba(12,18,30,.9))',
              }}
            >
              <span className="relative flex items-center justify-center w-[36px] h-[36px]">
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(233,201,124,.2), rgba(233,201,124,0) 68%)',
                    opacity: on ? 1 : 0.5,
                  }}
                />
                <TermGlyph
                  index={t.index}
                  className={`relative w-7 h-7 ${
                    on ? 'text-gold drop-shadow-[0_0_6px_rgba(233,201,124,.45)]' : 'text-[#d9bd8a] group-active:text-gold'
                  }`}
                />
              </span>
              <span className={`font-calligraphy text-[13px] leading-none tracking-[1px] mt-1 ${on ? 'text-gold' : 'text-ink/85'}`}>
                {t.name}
              </span>
              <span
                className="w-[5px] h-[5px] rounded-full mt-1.5"
                style={{
                  background: on ? '#e9c97c' : 'rgba(233,201,124,.45)',
                  boxShadow: on ? '0 0 8px rgba(233,201,124,.8)' : undefined,
                }}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
