import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { useCalendarStore } from '../store/useCalendarStore'
import { getJieqiState } from '../data/lunar'
import { Starfield } from './Starfield'
import { Dial } from './Dial'
import { TIER_CONFIG, usePerfTier } from './usePerfTier'

export function SceneCanvas() {
  const tier = usePerfTier()
  const cfg = TIER_CONFIG[tier]
  const currentDate = useCalendarStore((s) => s.currentDate)
  const shiftDate = useCalendarStore((s) => s.shiftDate)
  const selectedTerm = useCalendarStore((s) => s.selectedTerm)
  const showTerms = useCalendarStore((s) => s.showTerms)
  const [visible, setVisible] = useState(!document.hidden)
  const [ready, setReady] = useState(false)
  const setUiReady = useCalendarStore((s) => s.setUiReady)
  const onCreated = useCallback(() => {
    requestAnimationFrame(() => {
      setReady(true)
      setUiReady(true)
    })
  }, [setUiReady])

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const jq = getJieqiState(currentDate)
  const activeIdx = selectedTerm ?? jq.current.info?.index ?? 0
  const yearStart = new Date(currentDate.getFullYear(), 0, 1).getTime()
  const yearEnd = new Date(currentDate.getFullYear() + 1, 0, 1).getTime()
  const progress = (currentDate.getTime() - yearStart) / (yearEnd - yearStart)

  return (
    <motion.div
      className="absolute inset-0"
      style={{ pointerEvents: 'none' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <Canvas
        onCreated={onCreated}
        dpr={cfg.dpr}
        camera={{ position: [0, 0, 12], fov: 40 }}
        gl={{ antialias: tier !== 'low', alpha: true, powerPreference: 'high-performance' }}
        frameloop={visible ? 'always' : 'never'}
        style={{ pointerEvents: 'auto', touchAction: 'pan-y' }}
      >
        <ambientLight intensity={0.3} />
        <Starfield tier={tier} />
        {/* 整盘统一缩放：让星盘占屏比例接近参考稿 */}
        <group scale={1.16}>
          <Dial
            tier={tier}
            activeIndex={activeIdx}
            progress={progress}
            showTerms={showTerms}
            onShift={(dir) => shiftDate(dir)}
          />
        </group>
      </Canvas>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, transparent 78%, rgba(6,10,22,.5) 88%, rgba(6,10,22,.96) 95%, #060a16 100%)',
        }}
      />
    </motion.div>
  )
}
