import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import { Armillary } from './Armillary'
import { Ecliptic } from './Ecliptic'
import type { PerfTier } from './usePerfTier'

/** 全盘倾角，读起来像一只端起来的星盘 */
const DIAL_TILT: [number, number, number] = [0.26, 0, -0.04]
/** 整盘下移一点，给顶部导航留出呼吸间距 */
const DIAL_Y = -0.32

/** 静置时的常驻慢转：约 60 秒一圈，看得出在走，又不抢视线 */
const IDLE_SPIN = 0.105
/** 拖拽 1px 对应的转角，让盘面跟手 */
const DRAG_GAIN = 0.005
/** 松手后仍算「甩动」的角速度阈值（rad/s） */
const FLING = 1.1

interface Props {
  tier: PerfTier
  activeIndex: number
  progress: number
  showTerms: boolean
  /** 甩动后翻页，dir 为 +1 表示下一天 */
  onShift?: (dir: number) => void
}

/**
 * 整盘：地支刻度带、二十四节气环和当日标记都挂在这一层一起转，
 * 转动时各环的相对位置才不会被拆散。
 */
export function Dial({ tier, activeIndex, progress, showTerms, onShift }: Props) {
  const spinRef = useRef<THREE.Group>(null)
  const drag = useRef({ active: false, lastX: 0, lastT: 0, vel: 0 })
  const idle = useMemo(
    () =>
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        ? 0
        : IDLE_SPIN,
    [],
  )

  useFrame((_state, delta) => {
    const g = spinRef.current
    if (!g) return
    const d = drag.current
    if (d.active) return

    const dt = Math.min(delta, 0.05)
    g.rotation.z += d.vel * dt
    // 摩擦衰减，余速收得差不多时再平滑接回常驻自转，避免突兀地跳一下
    d.vel *= Math.exp(-2.4 * dt)
    if (Math.abs(d.vel - idle) < 1.2) {
      d.vel += (idle - d.vel) * Math.min(1, dt * 2)
    }
  })

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    const d = drag.current
    d.active = true
    d.lastX = e.clientX
    d.lastT = performance.now()
    d.vel = 0
    // R3F 的 target 代理了指针捕获，拖到画布外也能继续收到 move
    const target = e.target as EventTarget & { setPointerCapture?: (id: number) => void }
    try {
      target?.setPointerCapture?.(e.pointerId)
    } catch {
      // 合成事件或已失效的 pointerId 会抛错，捕获失败不影响拖拽本身
    }
    document.body.style.cursor = 'grabbing'
  }

  const onPointerMove = (e: ThreeEvent<PointerEvent>) => {
    const d = drag.current
    if (!d.active) return
    const dx = e.clientX - d.lastX
    if (!dx) return

    d.lastX = e.clientX
    const now = performance.now()
    const dt = Math.max(8, now - d.lastT) / 1000
    d.lastT = now

    // 向右拖 = 盘面顺时针转，与手指方向一致
    const step = -dx * DRAG_GAIN
    if (spinRef.current) spinRef.current.rotation.z += step
    d.vel = step / dt
  }

  const endDrag = (commit: boolean) => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    document.body.style.cursor = 'auto'
    if (commit && Math.abs(d.vel) > FLING) onShift?.(d.vel > 0 ? 1 : -1)
  }

  return (
    <group
      position={[0, DIAL_Y, 0]}
      rotation={DIAL_TILT}
      scale={tier === 'low' ? 0.95 : 1}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => endDrag(true)}
      onPointerCancel={() => endDrag(false)}
    >
      <group ref={spinRef}>
        <Armillary />
        <Ecliptic activeIndex={activeIndex} progress={progress} showTerms={showTerms} />
      </group>
    </group>
  )
}
