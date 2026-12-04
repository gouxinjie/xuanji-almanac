import { useState } from 'react'
import { motion } from 'framer-motion'
import { FortuneOverlay } from './FortuneOverlay'
import { useCalendarStore } from '../store/useCalendarStore'

const OUTER =
  'M24 5 H54 L62 1 H98 L106 5 H136 C144 5 148 9 148 17 V39 C148 47 144 51 136 51 H106 L98 55 H62 L54 51 H24 C16 51 12 47 12 39 V17 C12 9 16 5 24 5 Z'
const INNER =
  'M26 9.5 H53.5 L61.5 6 H98.5 L106.5 9.5 H134 C140 9.5 143 12.8 143 18 V38 C143 43.2 140 46.5 134 46.5 H106.5 L98.5 50 H61.5 L53.5 46.5 H26 C20 46.5 17 43.2 17 38 V18 C17 12.8 20 9.5 26 9.5 Z'

/** 星盘下方的匾牌，点击求签 */
export function SignPlaque() {
  const [open, setOpen] = useState(false)
  const uiReady = useCalendarStore((s) => s.uiReady)

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        className="relative block active:scale-[.97] transition-transform"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: uiReady ? 1 : 0, y: uiReady ? 0 : 8 }}
        transition={{ duration: 0.5, delay: uiReady ? 0.15 : 0 }}
        style={{ pointerEvents: uiReady ? 'auto' : 'none' }}
        // 未就绪时只是视觉隐藏，别让键盘/读屏聚焦到一个看不见的按钮
        aria-hidden={!uiReady}
        tabIndex={uiReady ? 0 : -1}
        aria-label="求签"
      >
        {/* 匾额两侧的金线：从盘沿引出，压住盘底的那一段弧 */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-full -translate-y-1/2 flex items-center"
        >
          <span className="h-px w-16 bg-[linear-gradient(to_left,rgba(233,201,124,.6),rgba(233,201,124,0))]" />
          <span className="w-[4px] h-[4px] rotate-45 bg-gold/70 shadow-[0_0_6px_rgba(233,201,124,.8)]" />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-full -translate-y-1/2 flex items-center"
        >
          <span className="w-[4px] h-[4px] rotate-45 bg-gold/70 shadow-[0_0_6px_rgba(233,201,124,.8)]" />
          <span className="h-px w-16 bg-[linear-gradient(to_right,rgba(233,201,124,.6),rgba(233,201,124,0))]" />
        </span>

        <svg viewBox="0 0 160 56" className="w-[138px] h-[46px] drop-shadow-[0_6px_18px_rgba(0,0,0,.6)]">
          <defs>
            <linearGradient id="plaqueG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6e2b0" />
              <stop offset="55%" stopColor="#e0be7a" />
              <stop offset="100%" stopColor="#b99a55" />
            </linearGradient>
          </defs>
          <path d={OUTER} fill="rgba(9,14,26,.9)" stroke="url(#plaqueG)" strokeWidth="1.3" />
          <path d={INNER} fill="none" stroke="rgba(233,201,124,.32)" strokeWidth="0.8" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center pl-[7px] font-calligraphy text-gold glow-gold text-[19px] tracking-[7px]">
          求签
        </span>
      </motion.button>
      <FortuneOverlay open={open} onClose={() => setOpen(false)} />
    </>
  )
}
