import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import { GlyphSprite } from './GlyphSprite'
import { GlowSprite } from './GlowSprite'
import type { PerfTier } from './usePerfTier'

const ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

/** 环半径（单位：世界坐标，1 单位 ≈ 63px） */
const R_SUN_RING = 0.32
const R_DOT_RING = 0.7
const R_INNER = 0.95
const R_BAND_IN = 1.09
const R_ZHI = 1.31
const R_BAND_OUT = 1.55
const R_TICK = 1.63
const R_PLATE = 2.03

/** 刻度数量：每 15° 一格，长刻落在地支分界上 */
const TICKS = 24

/** 全盘倾角，读起来像一只端起来的星盘 */
export const DIAL_TILT: [number, number, number] = [0.26, 0, -0.04]
/** 整盘下移一点，给顶部导航留出呼吸间距 */
export const DIAL_Y = -0.32

/** 细线环：0.5px 以下的 ring 会因像素栅格化变成虚线，统一压到 1px 上下 */
function HairlineRing({
  radius,
  width = 0.016,
  opacity = 0.26,
  color = '#c8a866',
}: {
  radius: number
  width?: number
  opacity?: number
  color?: string
}) {
  return (
    <mesh>
      <ringGeometry args={[radius, radius + width, 192]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

/** 软边底盘：硬边圆盘会在盘沿留下一道深色切边 */
function usePlateTexture() {
  const texture = useMemo(() => {
    const s = 512
    const cv = document.createElement('canvas')
    cv.width = cv.height = s
    const ctx = cv.getContext('2d')!
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
    g.addColorStop(0, 'rgba(4,8,18,0.82)')
    g.addColorStop(0.5, 'rgba(4,8,18,0.7)')
    g.addColorStop(0.78, 'rgba(4,8,18,0.4)')
    g.addColorStop(0.93, 'rgba(4,8,18,0.12)')
    g.addColorStop(1, 'rgba(4,8,18,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, s, s)

    const tex = new THREE.CanvasTexture(cv)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
  useEffect(() => () => texture.dispose(), [texture])
  return texture
}

/** 盘心一圈点状细环，补足内盘的层次 */
function useDotRingTexture() {
  const texture = useMemo(() => {
    const s = 512
    const cv = document.createElement('canvas')
    cv.width = cv.height = s
    const ctx = cv.getContext('2d')!
    const c = s / 2
    const r = s * 0.472
    ctx.fillStyle = 'rgba(233,201,124,0.45)'
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2
      ctx.beginPath()
      ctx.arc(c + Math.cos(a) * r, c + Math.sin(a) * r, 3.8, 0, Math.PI * 2)
      ctx.fill()
    }
    const tex = new THREE.CanvasTexture(cv)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
  useEffect(() => () => texture.dispose(), [texture])
  return texture
}

interface Props {
  tier: PerfTier
  onDrag?: (dir: number) => void
}

export function Armillary({ tier, onDrag }: Props) {
  const spinRef = useRef<THREE.Group>(null)
  const drag = useRef({ active: false, lastX: 0, velocity: 0 })
  const plateTex = usePlateTexture()
  const dotTex = useDotRingTexture()

  const ticks = useMemo(
    () =>
      Array.from({ length: TICKS }, (_, i) => ({
        a: -Math.PI / 2 - (i / TICKS) * Math.PI * 2,
        // 奇数为地支分界，画长刻，与刻度带上的放射线对齐
        major: i % 2 === 1,
      })),
    [],
  )

  // 地支为方位标记，不做常驻自转；甩动后靠余速自然停住
  useFrame((_state, delta) => {
    const d = drag.current
    if (!d.active) {
      d.velocity *= 0.93
      if (Math.abs(d.velocity) < 0.002) d.velocity = 0
    }
    if (spinRef.current) spinRef.current.rotation.z += d.velocity * delta
  })

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    drag.current.active = true
    drag.current.lastX = e.clientX
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  }
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!drag.current.active) return
    const dx = e.clientX - drag.current.lastX
    drag.current.lastX = e.clientX
    drag.current.velocity = dx * 0.012
  }
  const onUp = () => {
    if (drag.current.active && Math.abs(drag.current.velocity) > 0.4) {
      onDrag?.(Math.sign(drag.current.velocity))
    }
    drag.current.active = false
  }

  return (
    <group
      position={[0, DIAL_Y, 0]}
      rotation={DIAL_TILT}
      scale={tier === 'low' ? 0.95 : 1}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {/* 暗盘底：径向渐隐；renderOrder 提前绘制，避免盖住下方的地支 */}
      <mesh position={[0, 0, -0.16]} renderOrder={-2}>
        <circleGeometry args={[R_PLATE, 96]} />
        <meshBasicMaterial map={plateTex} transparent depthWrite={false} toneMapped={false} />
      </mesh>

      {/* 内盘层次：日核外的两道细环 + 一圈点状环 */}
      <HairlineRing radius={R_SUN_RING} opacity={0.2} />
      <HairlineRing radius={R_INNER} opacity={0.3} />
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[R_DOT_RING * 2, R_DOT_RING * 2]} />
        <meshBasicMaterial map={dotTex} transparent depthWrite={false} toneMapped={false} />
      </mesh>

      {/* 十二地支刻度带 + 外侧短刻：与地支一起随拖拽转动 */}
      <group ref={spinRef}>
        <HairlineRing radius={R_BAND_IN} width={0.014} opacity={0.3} />
        <HairlineRing radius={R_BAND_OUT} width={0.014} opacity={0.24} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = -Math.PI / 2 - ((i + 0.5) / 12) * Math.PI * 2
          const mid = (R_BAND_IN + R_BAND_OUT) / 2
          return (
            <mesh
              key={`spoke-${i}`}
              position={[Math.cos(a) * mid, Math.sin(a) * mid, 0]}
              rotation={[0, 0, a - Math.PI / 2]}
            >
              <planeGeometry args={[0.014, R_BAND_OUT - R_BAND_IN]} />
              <meshBasicMaterial
                color="#c8a866"
                transparent
                opacity={0.2}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          )
        })}

        {ZHI.map((z, i) => {
          const a = -Math.PI / 2 - (i / 12) * Math.PI * 2
          return (
            <GlyphSprite
              key={z}
              char={z}
              position={[Math.cos(a) * R_ZHI, Math.sin(a) * R_ZHI, 0]}
              size={0.33}
              opacity={1}
              color="#f2cc80"
            />
          )
        })}

        {ticks.map((t, i) => (
          <mesh
            key={i}
            position={[Math.cos(t.a) * R_TICK, Math.sin(t.a) * R_TICK, 0]}
            rotation={[0, 0, t.a - Math.PI / 2]}
          >
            <planeGeometry args={[t.major ? 0.02 : 0.012, t.major ? 0.082 : 0.046]} />
            <meshBasicMaterial
              color={t.major ? '#f0d79a' : '#c0a367'}
              transparent
              opacity={t.major ? 0.95 : 0.6}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* 中心星核 */}
      <GlowSprite size={1.9} intensity={0.72} position={[0, 0, -0.25]} />
      <mesh>
        <sphereGeometry args={[0.082, 20, 20]} />
        <meshStandardMaterial
          color="#fff6df"
          emissive="#f6e2b0"
          emissiveIntensity={2.2}
          metalness={0.3}
          roughness={0.3}
          toneMapped={false}
        />
      </mesh>
      <pointLight color="#f0d79a" intensity={1.6} distance={4.5} />
    </group>
  )
}
