import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { SOLAR_TERMS } from '../data/solarTerms'
import { useCalendarStore } from '../store/useCalendarStore'
import { DIAL_TILT, DIAL_Y } from './Armillary'
import { GlowSprite } from './GlowSprite'

interface Props {
  activeIndex: number
  progress: number
  showTerms?: boolean
}

/** 二十四节气点所在的外圈 */
const RADIUS = 1.96
/** 外圈之外再淡出一道光环，让盘面有边界感而不显生硬 */
const HALO = 2.08

export function Ecliptic({ activeIndex, progress, showTerms = true }: Props) {
  const sunRef = useRef<THREE.Group>(null)
  const selectTerm = useCalendarStore((s) => s.selectTerm)

  const nodes = useMemo(
    () =>
      SOLAR_TERMS.map((t, i) => {
        const angle = (i / 24) * Math.PI * 2 - Math.PI / 2
        return { ...t, angle, x: Math.cos(angle) * RADIUS, y: Math.sin(angle) * RADIUS }
      }),
    [],
  )

  const sunAngle = -Math.PI / 2 + progress * Math.PI * 2

  useFrame((state) => {
    if (sunRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1
      sunRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group position={[0, DIAL_Y, 0]} rotation={DIAL_TILT}>
      {/* 外圈细环 + 外侧淡环 */}
      <mesh>
        <ringGeometry args={[RADIUS, RADIUS + 0.011, 192]} />
        <meshBasicMaterial color="#93aabc" transparent opacity={0.4} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh>
        <ringGeometry args={[HALO, HALO + 0.008, 192]} />
        <meshBasicMaterial color="#8fa6b8" transparent opacity={0.12} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      {showTerms &&
        nodes.map((n) => {
          const active = n.index === activeIndex
          // 每六个节气点取一个冷色，呼应「分至」节点的星芒感
          const cold = n.index % 6 === 0
          return (
            <group key={n.name} position={[n.x, n.y, 0]}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation()
                  selectTerm(n.index)
                }}
                onPointerOver={(e) => {
                  e.stopPropagation()
                  document.body.style.cursor = 'pointer'
                }}
                onPointerOut={() => (document.body.style.cursor = 'auto')}
              >
                <sphereGeometry args={[active ? 0.062 : 0.038, 12, 12]} />
                <meshStandardMaterial
                  color={active ? '#e8fff9' : cold ? '#dfeef8' : '#d3bb8a'}
                  emissive={active ? '#7fd4c1' : cold ? '#8fb6c9' : '#a98b4e'}
                  emissiveIntensity={active ? 2.2 : 0.85}
                  toneMapped={false}
                />
              </mesh>
              {active && (
                <>
                  <GlowSprite rgb="127,212,193" size={0.46} intensity={0.5} position={[0, 0, -0.04]} />
                  <mesh>
                    <ringGeometry args={[0.088, 0.1, 48]} />
                    <meshBasicMaterial
                      color="#7fd4c1"
                      transparent
                      opacity={0.6}
                      side={THREE.DoubleSide}
                      toneMapped={false}
                      depthWrite={false}
                    />
                  </mesh>
                </>
              )}
            </group>
          )
        })}

      {/* 今日标记：沿黄道滑动的小太阳 */}
      {showTerms && (
        <group ref={sunRef} position={[Math.cos(sunAngle) * RADIUS, Math.sin(sunAngle) * RADIUS, 0.04]}>
          <GlowSprite rgb="255,226,150" size={0.5} intensity={0.55} position={[0, 0, -0.05]} />
          <mesh>
            <sphereGeometry args={[0.046, 20, 20]} />
            <meshBasicMaterial color="#ffe9b5" toneMapped={false} />
          </mesh>
        </group>
      )}
    </group>
  )
}
