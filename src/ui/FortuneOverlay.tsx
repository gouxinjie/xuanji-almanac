import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useCalendarStore } from '../store/useCalendarStore'
import { CloudMotif } from './ornaments'

const FORTUNES = [
  '天时地利，宜顺势而为。',
  '静水流深，不宜操之过急。',
  '云开月明，好事多在午后。',
  '守成为上，谨言可避是非。',
  '星移斗转，变化之中藏机遇。',
  '心安即是归处，万事随缘。',
  '明月初升，所愿终有回响。',
  '风平浪静，正是蓄势之时。',

  '潮汐有信，来去各有时节。',
  '水深流缓，成事不争一夕。',
  '日拱一卒，功不唐捐。',
  '尚未起风，先把帆修整好。',
  '水到渠成，不必强求早熟。',
  '节气未到，莫催花开。',
  '慢一步看路，快一步落子。',
  '春耕不问收成，秋来自有回响。',

  '进不如守，守不如养。',
  '更进一步前，先看清脚下。',
  '收得住手，才收得住局。',
  '锋芒暂敛，非是无力。',
  '退半步者，往往先至。',
  '守拙胜巧，静中自有机。',
  '不与人争，反得其位。',
  '当断则断，当守则守。',

  '话到七分，留三分余地。',
  '多闻少言，是非自远。',
  '诺不轻许，许则必践。',
  '不言人过，是厚道也是聪明。',
  '听人把话说完，再开口。',
  '一句冷言，三年难暖。',

  '心定则事定，事定则路宽。',
  '忧不在事，多在想象之中。',
  '把心放平，山也不过如此。',
  '不必事事周全，先安自己。',
  '当局者迷，退一步便清。',
  '夜深人静时，答案已在心里。',
  '放过自己，也是一种成全。',

  '合则同行，不合各自安好。',
  '帮人一程，不图一程。',
  '旧友重逢，宜温不宜热。',
  '人情如茶，厚薄皆可回甘。',
  '远是非，近良友，其余随缘。',
  '有人同行时，路就不算长。',

  '功不唐捐，只是尚未显形。',
  '有所得时，须念有所失。',
  '好事多磨，磨完便是好事。',
  '回头看，走过的都算路。',
  '宜早睡，宜少思，宜见故人。',
]

/** 签章两侧的云头纹：一道内收的云勾，尾端缀一枚菱星 */
function SealFlourish({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 68 44"
      className={`h-11 w-[68px] shrink-0 ${flip ? '-scale-x-100' : ''}`}
      fill="none"
      stroke="rgba(233,201,124,.4)"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 22h21" opacity=".55" />
      <path d="M24 22c0-6.6 5-11.6 11.4-11.6 5 0 8.6 3.2 8.6 7 0 3.2-2.5 5.6-5.6 5.6" />
      <path d="M24 22c0 6.6 5 11.6 11.4 11.6 5 0 8.6-3.2 8.6-7 0-3.2-2.5-5.6-5.6-5.6" opacity=".7" />
      <path d="M47 22h8" opacity=".45" />
      <path d="M59 22l3.4-2.8 3.4 2.8-3.4 2.8z" fill="rgba(233,201,124,.55)" stroke="none" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" strokeLinecap="round" />
    </svg>
  )
}

export function FortuneOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const date = useCalendarStore((s) => s.currentDate)
  const [seed, setSeed] = useState(0)
  const text = useMemo(() => {
    const n = date.getDate() + date.getMonth() + seed
    return FORTUNES[n % FORTUNES.length]
  }, [date, seed])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-8 bg-[rgba(4,7,14,.82)]"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="今日签文"
            initial={{ scale: 0.9, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="fortune-card w-full max-w-[336px] px-6 pt-8 pb-7 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="关闭"
              className="absolute top-3 right-3 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(233,201,124,.45)] bg-[rgba(8,13,24,.9)] text-gold active:bg-[rgba(233,201,124,.12)]"
            >
              <CloseIcon />
            </button>

            <div className="relative z-10">
              {/* 卡底云气：两朵极淡的祥云压住下缘 */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-2 -z-10">
                <div className="flex items-end justify-between px-0.5 opacity-[.07]">
                  <CloudMotif className="w-28 -translate-x-4 translate-y-5 text-gold" />
                  <CloudMotif className="w-28 translate-x-4 translate-y-5 -scale-x-100 text-gold" />
                </div>
              </div>

              {/* 签章 + 云头纹 */}
              <div className="relative mb-4 flex h-[76px] items-center justify-center">
                <div className="pointer-events-none absolute top-1/2 right-[calc(50%+40px)] -translate-y-1/2">
                  <SealFlourish flip />
                </div>
                <div className="pointer-events-none absolute top-1/2 left-[calc(50%+40px)] -translate-y-1/2">
                  <SealFlourish />
                </div>
                <div className="fortune-seal">
                  <span className="fortune-text font-calligraphy text-[32px] leading-none" style={{ paddingTop: 2 }}>
                    签
                  </span>
                </div>
              </div>

              <div className="fortune-text font-calligraphy text-[22px] leading-[1.9] tracking-[1.5px]">{text}</div>

              <div className="mt-5 flex items-center justify-center gap-2">
                <span className="h-px w-7 bg-[linear-gradient(to_right,transparent,rgba(233,201,124,.38))]" />
                <span className="h-[3px] w-[3px] rotate-45 bg-gold/45" />
                <span className="text-[11px] tracking-[1.5px] text-[rgba(214,198,168,.62)]">
                  玄玑历 · {date.getFullYear()}年{date.getMonth() + 1}月{date.getDate()}日
                </span>
                <span className="h-[3px] w-[3px] rotate-45 bg-gold/45" />
                <span className="h-px w-7 bg-[linear-gradient(to_left,transparent,rgba(233,201,124,.38))]" />
              </div>

              <div className="mt-7 flex items-center justify-center gap-3">
                <button onClick={() => setSeed((s) => s + 1)} className="fortune-btn fortune-btn-ghost">
                  再求一签
                </button>
                <button onClick={onClose} className="fortune-btn fortune-btn-solid">
                  收 签
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
