import { useEffect } from 'react'
import { useCalendarStore } from '../store/useCalendarStore'
import { TodayCard } from '../ui/TodayCard'
import { JieqiPanel } from '../ui/JieqiPanel'
import { SignPlaque } from '../ui/SignPlaque'
import { ChevronDown } from '../ui/icons'

export function Home() {
  const shiftDate = useCalendarStore((s) => s.shiftDate)
  const showTerms = useCalendarStore((s) => s.showTerms)
  const toggleTerms = useCalendarStore((s) => s.toggleTerms)
  const date = useCalendarStore((s) => s.currentDate)

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.round((date.getTime() - today.getTime()) / 86400000)
  const label = diff === 0 ? '今日' : diff > 0 ? `后 ${diff} 天` : `前 ${-diff} 天`

  useEffect(() => {
    let x: number | null = null
    const onStart = (e: TouchEvent) => {
      // 落在星盘上的横向拖动交给盘面自己转，别再顺手翻页
      const onCanvas = (e.target as Element | null)?.closest?.('canvas')
      x = onCanvas ? null : e.touches[0].clientX
    }
    const onEnd = (e: TouchEvent) => {
      if (x === null) return
      const dx = e.changedTouches[0].clientX - x
      if (Math.abs(dx) > 70) shiftDate(dx < 0 ? 1 : -1)
    }
    document.addEventListener('touchstart', onStart, { passive: true })
    document.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      document.removeEventListener('touchstart', onStart)
      document.removeEventListener('touchend', onEnd)
    }
  }, [shiftDate])

  return (
    <div className="relative z-10 pointer-events-none">
      {/* 星盘下方挂匾：只让匾额上沿轻压盘底外圈，盘面圆形保持完整；
          这一层留空给星盘接收拖拽，只有匾额本身吃点击 */}
      <div className="relative h-[320px]">
        <div className="absolute inset-x-0 bottom-3 flex justify-center pointer-events-auto">
          <SignPlaque />
        </div>
      </div>

      <div className="relative px-5 pb-12 pointer-events-auto">
        <div className="flex justify-center">
          <button
            onClick={toggleTerms}
            className="flex items-center gap-1.5 rounded-full border border-[rgba(233,201,124,.18)] bg-[rgba(11,16,28,.66)] px-3.5 py-[7px] text-[10px] tracking-[2px] text-ink/60 active:bg-[rgba(233,201,124,.08)] transition-colors"
          >
            {showTerms ? '区间图' : '星盘图'} · {label}
            <ChevronDown className="w-3 h-3 text-gold/60" />
          </button>
        </div>

        <TodayCard />
        <JieqiPanel />

        <div className="relative text-center pt-12 pb-5">
          {/* 匾额上沿：渐隐金线托一枚菱形 */}
          <div className="flex items-center justify-center gap-2.5 mb-7" aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[rgba(233,201,124,.38)]" />
            <span className="section-ornament scale-75 opacity-80" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[rgba(233,201,124,.38)]" />
          </div>

          {/* 匾文：两句对仗，上句描金、下句转暖灰，中间圆点压暗 */}
          <div className="font-calligraphy text-[13.5px] leading-[2.05] tracking-[3.4px]">
            <p className="text-[#d3c8b0] [text-shadow:0_0_18px_rgba(233,201,124,.16)]">
              观天象以授时
              <span className="mx-2.5 text-[11px] text-gold/40">·</span>
              察地理以择吉
            </p>
            <p className="text-[#a79e8b]">顺天应人，则万事可成</p>
          </div>

          {/* 落款：玄玑历 · 甲子循环 */}
          <div className="flex items-center justify-center gap-3 mt-7">
            <span className="h-px w-9 bg-gradient-to-r from-transparent to-[rgba(233,201,124,.28)]" />
            <span className="text-[9px] tracking-[4.5px]">
              <span className="text-gold/45">玄玑历</span>
              <span className="mx-1.5 text-gold/25">·</span>
              <span className="text-[#78736a]">甲子循环</span>
            </span>
            <span className="h-px w-9 bg-gradient-to-l from-transparent to-[rgba(233,201,124,.28)]" />
          </div>
        </div>
      </div>
    </div>
  )
}
