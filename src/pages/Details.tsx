import { useMemo, type ReactNode } from 'react'
import { getDayAlmanac } from '../data/lunar'
import { useCalendarStore } from '../store/useCalendarStore'

function Block({ icon, title, accent = 'gold', children }: {
  icon: string
  title: string
  accent?: 'gold' | 'jade' | 'cinnabar'
  children: ReactNode
}) {
  const tone =
    accent === 'jade' ? 'border-jade/45 text-jade' : accent === 'cinnabar' ? 'border-cinnabar/45 text-cinnabar' : 'border-gold/40 text-gold'
  return (
    <div className="panel px-4 py-4">
      <div className="flex items-center gap-2.5 mb-3">
        <span className={`w-7 h-7 rounded-full border flex items-center justify-center font-calligraphy text-[13px] ${tone}`}>
          {icon}
        </span>
        <span className="font-calligraphy text-gold text-[15px] tracking-[3px]">{title}</span>
        <span className="flex-1 h-px bg-gradient-to-r from-[rgba(232,200,119,.18)] to-transparent" />
      </div>
      {children}
    </div>
  )
}

const chip = (tone: 'jade' | 'cinnabar') =>
  tone === 'jade'
    ? 'text-[10px] px-2 py-1 rounded-md bg-[rgba(111,179,160,.09)] text-[#a9cec4] tracking-[1px]'
    : 'text-[10px] px-2 py-1 rounded-md bg-[rgba(201,80,63,.1)] text-[#e0aca5] tracking-[1px]'

export function Details() {
  const date = useCalendarStore((s) => s.currentDate)
  const a = useMemo(() => getDayAlmanac(date), [date])

  return (
    <div className="page-shell">
      <div className="page-head">
        <h1>黄历详览</h1>
        <p>
          {a.solarY}年{a.solarM}月{a.solarD}日 · 周{a.week}
          {a.jieQi ? ` · ${a.jieQi}` : ''}
        </p>
      </div>

      {/* 三元信息条 */}
      <div className="panel mb-4 px-1 py-4 grid grid-cols-3 divide-x divide-[rgba(232,200,119,.1)]">
        <div className="text-center px-1">
          <div className="text-muted/50 text-[9px] tracking-[2px] mb-1.5">值日星神</div>
          <div className={`font-calligraphy text-lg tracking-[1px] ${a.isHuangDao ? 'text-gold' : 'text-cinnabar'}`}>
            {a.tianShen}
          </div>
          <div className={`text-[9px] mt-1 ${a.isHuangDao ? 'text-gold/55' : 'text-cinnabar/60'}`}>{a.tianShenLuck}</div>
        </div>
        <div className="text-center px-1">
          <div className="text-muted/50 text-[9px] tracking-[2px] mb-1.5">日纳音</div>
          <div className="font-calligraphy text-jade text-lg tracking-[1px]">{a.naYin}</div>
          <div className="text-muted/45 text-[9px] mt-1">{a.dayGZ}日</div>
        </div>
        <div className="text-center px-1">
          <div className="text-muted/50 text-[9px] tracking-[2px] mb-1.5">冲煞</div>
          <div className="font-calligraphy text-ink/80 text-lg tracking-[1px]">
            冲{a.chong.replace(/[（(][^）)]*[）)]/g, '')}
          </div>
          <div className="text-muted/45 text-[9px] mt-1">煞{a.sha}</div>
        </div>
      </div>

      <div className="space-y-3">
        <Block icon="彭" title="彭祖百忌">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['天干之忌', a.pengZuGan],
              ['地支之忌', a.pengZuZhi],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-[rgba(8,12,22,.5)] px-2.5 py-2.5">
                <div className="text-muted/45 text-[9px] tracking-[1px] mb-1.5">{k}</div>
                <div className="text-ink/72 text-[11px] leading-[1.75]">{v}</div>
              </div>
            ))}
          </div>
        </Block>

        <Block icon="吉" title="吉神宜趋" accent="jade">
          <div className="flex flex-wrap gap-1.5">
            {a.jiShen.length
              ? a.jiShen.map((s) => <span key={s} className={chip('jade')}>{s}</span>)
              : <span className="text-muted/50 text-[11px]">今日无吉神值日</span>}
          </div>
        </Block>

        <Block icon="凶" title="凶煞宜忌" accent="cinnabar">
          <div className="flex flex-wrap gap-1.5">
            {a.xiongSha.length
              ? a.xiongSha.map((s) => <span key={s} className={chip('cinnabar')}>{s}</span>)
              : <span className="text-muted/50 text-[11px]">今日无凶煞值日</span>}
          </div>
        </Block>

        <Block icon="方" title="神煞方位">
          <div className="grid grid-cols-3 gap-2">
            {[
              ['喜神', a.xiPos],
              ['财神', a.caiPos],
              ['福神', a.fuPos],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-[rgba(8,12,22,.5)] py-3 text-center">
                <div className="font-calligraphy text-gold text-base tracking-[1px]">{v}</div>
                <div className="text-muted/45 text-[9px] mt-1.5 tracking-[1px]">{k}</div>
              </div>
            ))}
          </div>
        </Block>

        <Block icon="宜" title="今日宜忌">
          <div className="flex flex-wrap gap-1.5">
            {a.yi.map((y) => <span key={'y' + y} className={chip('jade')}>{y}</span>)}
          </div>
          <div className="my-3.5 h-px bg-[rgba(232,200,119,.09)]" />
          <div className="flex flex-wrap gap-1.5">
            {a.ji.map((j) => <span key={'j' + j} className={chip('cinnabar')}>{j}</span>)}
          </div>
        </Block>
      </div>

      <div className="text-muted/40 text-[10px] leading-relaxed mt-6 text-center tracking-[1px]">
        数据来源 lunar-javascript 权威历表 · 仅供民俗文化参考
      </div>
    </div>
  )
}
