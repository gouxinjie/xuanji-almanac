import { useMemo, useState } from 'react'
import { findAuspiciousDays, getDayAlmanac } from '../data/lunar'

const EVENTS = ['嫁娶', '开市', '动土', '出行', '搬移', '祭祀', '求子']
const WINDOWS = [30, 60, 90]

export function Auspicious() {
  const [event, setEvent] = useState('嫁娶')
  const [windowDays, setWindowDays] = useState(60)

  // 按日期先后排列，吉度作为参考列；跨月不会来回跳
  const results = useMemo(
    () =>
      [...findAuspiciousDays(new Date(), windowDays, event)].sort(
        (x, y) => x.date.getTime() - y.date.getTime() || y.score - x.score,
      ),
    [event, windowDays],
  )

  return (
    <div className="page-shell">
      <div className="page-head">
        <h1>择吉</h1>
        <p>事项择日 · 趋吉避凶</p>
      </div>

      <div className="panel px-4 py-4 mb-6">
        <div className="text-muted/60 text-[10px] tracking-[3px] mb-2.5">选择事项</div>
        <div className="flex flex-wrap gap-2">
          {EVENTS.map((e) => {
            const on = event === e
            return (
              <button
                key={e}
                onClick={() => setEvent(e)}
                className={`px-3.5 py-1.5 rounded-full text-xs tracking-[2px] transition-all duration-250 border ${
                  on
                    ? 'border-[rgba(232,200,119,.55)] text-gold bg-[rgba(232,200,119,.14)]'
                    : 'border-[rgba(232,200,119,.14)] text-muted/75'
                }`}
              >
                {e}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2 mt-4 pt-3.5 border-t border-[rgba(232,200,119,.1)]">
          <span className="text-muted/55 text-[10px] tracking-[2px] mr-auto">查询范围</span>
          <div className="flex p-0.5 rounded-lg bg-[rgba(8,12,22,.6)] border border-[rgba(232,200,119,.08)]">
            {WINDOWS.map((w) => (
              <button
                key={w}
                onClick={() => setWindowDays(w)}
                className={`px-3 py-1 rounded-md text-[10px] tracking-[1px] transition-all ${
                  windowDays === w ? 'text-gold bg-[rgba(232,200,119,.13)]' : 'text-muted/60'
                }`}
              >
                {w}天
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="section-title">
        <span>「{event}」吉日</span>
        <span className="text-muted/50 text-[10px] tracking-[1px] -ml-0.5">
          未来 {windowDays} 天 · {results.length} 日
        </span>
      </div>

      {results.length === 0 ? (
        <div className="panel px-5 py-12 text-center">
          <div className="font-calligraphy text-muted/85 text-sm tracking-[2px]">此范围内未见适宜「{event}」之日</div>
          <div className="text-muted/50 text-[10px] mt-2.5 tracking-[1px]">可扩大查询范围，或另择他事</div>
        </div>
      ) : (
        <div className="space-y-2">
          {results.map((r, i) => {
            const a = getDayAlmanac(r.date)
            const top = r.score >= 95
            return (
              <div
                key={r.date.toISOString()}
                className="panel px-3.5 py-3 flex items-center gap-3.5 animate-fade-up"
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
              >
                {/* 日期块：月在上、日在下，避免跨月排序时误读 */}
                <div className="shrink-0 w-[52px] text-center">
                  <div className="text-muted/55 text-[9px] tracking-[1px]">
                    {r.date.getMonth() + 1} 月
                  </div>
                  <div className={`font-calligraphy text-[26px] leading-none mt-1 ${top ? 'text-gold glow-gold' : 'text-ink/85'}`}>
                    {r.date.getDate()}
                  </div>
                </div>

                <div className="w-px self-stretch bg-[rgba(232,200,119,.1)]" />

                {/* 主体 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-calligraphy text-ink/85 text-[13px] tracking-[1px]">
                      {a.dayGZ}日
                    </span>
                    <span className="text-muted/45 text-[9px]">{a.monthGZ}月</span>
                    <span className="text-jade/70 text-[9px] ml-auto">{r.tianShen}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {r.yi.slice(0, 5).map((y) => (
                      <span
                        key={y}
                        className="text-[9px] px-1.5 py-0.5 rounded bg-[rgba(111,179,160,.09)] text-[#a9cec4] tracking-[1px]"
                      >
                        {y}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 吉度 */}
                <div className="shrink-0 text-center w-10">
                  <div className={`font-calligraphy text-[17px] leading-none tabular-nums ${top ? 'text-gold' : 'text-jade/80'}`}>
                    {r.score}
                  </div>
                  <div className="text-muted/40 text-[8px] mt-1.5 tracking-[1px]">吉度</div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="text-muted/40 text-[10px] leading-relaxed mt-6 text-center tracking-[1px]">
        依传统宜忌规则推演 · 仅供民俗文化参考
      </div>
    </div>
  )
}
