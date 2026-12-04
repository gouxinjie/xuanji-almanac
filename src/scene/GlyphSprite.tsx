import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * 用 canvas 贴图绘制 3D 文字精灵。
 * 相比 drei 的 <Html>，它不产生任何 DOM 节点，也不会另起 react root，
 * 适合在场景里做装饰性汉字（八卦、方位等）。
 */
export function GlyphSprite({
  char,
  position,
  size = 0.3,
  opacity = 0.55,
  color = '#e8c877',
}: {
  char: string
  position: [number, number, number]
  size?: number
  opacity?: number
  color?: string
}) {
  const texture = useMemo(() => {
    const s = 256
    const cv = document.createElement('canvas')
    cv.width = cv.height = s
    const ctx = cv.getContext('2d')!

    ctx.font = '196px "STKaiti", "KaiTi", "Songti SC", serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = color
    ctx.shadowColor = color
    ctx.shadowBlur = 8
    ctx.fillText(char, s / 2, s / 2 + 4)

    const tex = new THREE.CanvasTexture(cv)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    // 透明底文字做 mipmap 时会把字色和透明黑平均，导致缩小后发灰；
    // 预乘 alpha 让各级 mip 保持笔画原有亮度
    tex.premultiplyAlpha = true
    return tex
  }, [char, color])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <sprite position={position} scale={[size, size, 1]}>
      <spriteMaterial
        map={texture}
        transparent
        premultipliedAlpha
        opacity={opacity}
        depthWrite={false}
        toneMapped={false}
      />
    </sprite>
  )
}
