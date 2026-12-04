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
    let x = 0
    const onStart = (e: TouchEvent) => { x = e.touches[0].clientX }
    const onEnd = (e: TouchEvent) => {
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
    <div className="relative z-10">
      {/* 星盘下方挂匾：上移一段，让匾额压住盘底外圈 */}
      <div className="relative h-[320px]">
        <div className="absolute inset-x-0 bottom-6 flex justify-center">
          <SignPlaque />
        </div>
      </div>

      <div className="relative px-5 pb-12">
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

        <div className="text-center pt-10 pb-4">
          <div className="font-calligraphy text-muted/70 text-[13px] leading-[2] tracking-[3px]">
            观天象以授时 · 察地理以择吉
            <br />
            顺天应人，则万事可成
          </div>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-8 bg-[rgba(233,201,124,.2)]" />
            <span className="text-[#4d4f5a] text-[9px] tracking-[4px]">玄玑历 · 甲子循环</span>
            <span className="h-px w-8 bg-[rgba(233,201,124,.2)]" />
          </div>
        </div>
      </div>
    </div>
  )
}
