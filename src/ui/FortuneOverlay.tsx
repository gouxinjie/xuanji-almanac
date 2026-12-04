import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useCalendarStore } from '../store/useCalendarStore'

const FORTUNES = [
  '天时地利，宜顺势而为。',
  '静水流深，不宜操之过急。',
  '云开月明，好事多在午后。',
  '守成为上，谨言可避是非。',
  '星移斗转，变化之中藏机遇。',
  '心安即是归处，万事随缘。',
  '明月初升，所愿终有回响。',
  '风平浪静，正是蓄势之时。',
]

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
            initial={{ scale: 0.9, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="w-full max-w-xs rounded-2xl border border-[rgba(232,200,119,.22)] px-7 py-8 text-center"
            style={{ background: 'linear-gradient(160deg,#141b2e,#0b101d)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-13 h-13 mx-auto mb-4 rounded-full border border-cinnabar flex items-center justify-center font-calligraphy text-cinnabar text-xl" style={{ width: 52, height: 52 }}>
              签
            </div>
            <div className="font-calligraphy text-gold text-xl leading-loose tracking-widest mb-2">{text}</div>
            <div className="text-muted text-[11px] tracking-wider mb-6">
              玄玑历 · {date.getFullYear()}年{date.getMonth() + 1}月{date.getDate()}日
            </div>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => setSeed((s) => s + 1)}
                className="border border-[rgba(232,200,119,.22)] text-gold rounded-full px-4 py-2 text-xs tracking-widest active:bg-[rgba(232,200,119,.1)]"
              >
                再求一签
              </button>
              <button
                onClick={onClose}
                className="border border-[rgba(232,200,119,.22)] text-gold rounded-full px-6 py-2 text-xs tracking-widest active:bg-[rgba(232,200,119,.1)]"
              >
                收 签
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
