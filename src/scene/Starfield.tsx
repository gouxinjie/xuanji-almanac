import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { PerfTier } from './usePerfTier'
import { TIER_CONFIG } from './usePerfTier'

const starVertex = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  uniform float uTime;
  uniform float uSize;
  varying float vAlpha;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uSize * aScale * (26.0 / -mvPosition.z);
    vAlpha = 0.35 + 0.55 * abs(sin(uTime * 0.7 + aPhase));
  }
`

const starFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(1.0, 0.93, 0.76), vAlpha * glow);
  }
`

export function Starfield({ tier }: { tier: PerfTier }) {
  const cfg = TIER_CONFIG[tier]
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const meteorRef = useRef<THREE.Mesh>(null)
  const meteorT = useRef(0)

  const { positions, scales, phases } = useMemo(() => {
    const n = cfg.stars
    const positions = new Float32Array(n * 3)
    const scales = new Float32Array(n)
    const phases = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const r = 18 + Math.random() * 34
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.cos(phi)
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
      scales[i] = 0.5 + Math.random() * 1.8
      phases[i] = Math.random() * Math.PI * 2
    }
    return { positions, scales, phases }
  }, [cfg.stars])

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: cfg.particleSize * 100 } }),
    [cfg.particleSize],
  )

  useFrame((state, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime
      matRef.current.uniforms.uSize.value = cfg.particleSize * 100
    }
    const m = meteorRef.current
    if (m) {
      meteorT.current += delta * 0.28
      if (meteorT.current > 1) meteorT.current -= 1
      const t = meteorT.current
      m.position.set(16 - t * 34, 12 - t * 16, -8)
      m.scale.setScalar(0.5 + Math.sin(t * Math.PI) * 1.0)
      const mat = m.material as THREE.MeshBasicMaterial
      mat.opacity = Math.sin(t * Math.PI) * 0.28
    }
  })

  return (
    <group>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={matRef}
          vertexShader={starVertex}
          fragmentShader={starFragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <mesh ref={meteorRef} rotation={[0, 0, -0.72]}>
        <planeGeometry args={[0.008, 3]} />
        <meshBasicMaterial color="#e8c877" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  )
}
