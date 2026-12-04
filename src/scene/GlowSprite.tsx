import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * 径向渐变贴图做的辉光精灵，用于中心星核的柔光。
 * additive 混合比单纯放大球体更接近真实光源的衰减。
 */
export function GlowSprite({
  rgb = '255,232,170',
  size = 2.4,
  intensity = 0.85,
  position = [0, 0, -0.2] as [number, number, number],
}: {
  rgb?: string
  size?: number
  intensity?: number
  position?: [number, number, number]
}) {
  const texture = useMemo(() => {
    const s = 256
    const cv = document.createElement('canvas')
    cv.width = cv.height = s
    const ctx = cv.getContext('2d')!
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
    g.addColorStop(0, `rgba(${rgb},${intensity})`)
    g.addColorStop(0.1, `rgba(${rgb},${intensity * 0.5})`)
    g.addColorStop(0.34, `rgba(${rgb},${intensity * 0.13})`)
    g.addColorStop(1, `rgba(${rgb},0)`)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, s, s)

    const tex = new THREE.CanvasTexture(cv)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [rgb, intensity])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <sprite position={position} scale={[size, size, 1]}>
      <spriteMaterial
        map={texture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  )
}
