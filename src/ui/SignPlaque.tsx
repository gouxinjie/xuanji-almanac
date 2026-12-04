import { useState } from 'react'
import { motion } from 'framer-motion'
import { FortuneOverlay } from './FortuneOverlay'
import { useCalendarStore } from '../store/useCalendarStore'

// 牌形：左右为竖直端边、四角斜切，取参考稿的「悬匾」轮廓
const OUTER =
  'M4 16 Q4 13.2 6 11.2 L12.8 4.4 Q14.6 2.6 17.2 2.6 H142.8 Q145.4 2.6 147.2 4.4 L154 11.2 Q156 13.2 156 16 V40 Q156 42.8 154 44.8 L147.2 51.6 Q145.4 53.4 142.8 53.4 H17.2 Q14.6 53.4 12.8 51.6 L6 44.8 Q4 42.8 4 40 Z'
// 内框：整体内缩约 3px 的描金细线
const INNER =
  'M8.6 17.4 Q8.6 15.6 10 14.2 L16 8.2 Q17.4 6.8 19.2 6.8 H140.8 Q142.6 6.8 144 8.2 L150 14.2 Q151.4 15.6 151.4 17.4 V38.6 Q151.4 40.4 150 41.8 L144 47.8 Q142.6 49.2 140.8 49.2 H19.2 Q17.4 49.2 16 47.8 L10 41.8 Q8.6 40.4 8.6 38.6 Z'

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
          <span className="h-px w-16 bg-[linear-gradient(to_left,rgba(233,201,124,.72),rgba(233,201,124,0))]" />
          <span className="w-[5px] h-[5px] rotate-45 bg-gold/85 shadow-[0_0_9px_rgba(233,201,124,.95)]" />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-full -translate-y-1/2 flex items-center"
        >
          <span className="w-[5px] h-[5px] rotate-45 bg-gold/85 shadow-[0_0_9px_rgba(233,201,124,.95)]" />
          <span className="h-px w-16 bg-[linear-gradient(to_right,rgba(233,201,124,.72),rgba(233,201,124,0))]" />
        </span>

        <svg
          viewBox="0 0 160 56"
          className="w-[138px] h-[46px] drop-shadow-[0_6px_18px_rgba(0,0,0,.6)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="plaqueG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6e2b0" />
              <stop offset="55%" stopColor="#e0be7a" />
              <stop offset="100%" stopColor="#b99a55" />
            </linearGradient>
            <linearGradient id="plaqueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141c2e" stopOpacity=".94" />
              <stop offset="52%" stopColor="#0a1020" stopOpacity=".96" />
              <stop offset="100%" stopColor="#070b15" stopOpacity=".96" />
            </linearGradient>
          </defs>
          <path d={OUTER} fill="url(#plaqueFill)" stroke="url(#plaqueG)" strokeWidth="1.2" strokeLinejoin="round" />
          <path d={INNER} fill="none" stroke="rgba(233,201,124,.34)" strokeWidth="0.75" strokeLinejoin="round" />
        </svg>
        <span
          className="gold-text absolute inset-0 flex items-center justify-center pl-[8px] font-calligraphy text-[21px] tracking-[8px]"
          style={{
            backgroundImage: 'linear-gradient(180deg,#fff4d2 0%,#f1d18b 42%,#c89540 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            filter: 'drop-shadow(0 0 12px rgba(233,201,124,.42))',
          }}
        >
          求签
        </span>
      </motion.button>
      <FortuneOverlay open={open} onClose={() => setOpen(false)} />
    </>
  )
}
