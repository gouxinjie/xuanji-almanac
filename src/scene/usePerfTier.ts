import { useEffect, useState } from 'react'

export type PerfTier = 'high' | 'medium' | 'low'

function detect(): PerfTier {
  const nav = navigator as Navigator & { deviceMemory?: number; hardwareConcurrency?: number }
  const mem = nav.deviceMemory ?? 4
  const cores = nav.hardwareConcurrency ?? 4
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(nav.userAgent)
  if (mobile && (mem <= 2 || cores <= 4)) return 'low'
  if (mobile || mem <= 4) return 'medium'
  return 'high'
}

export function usePerfTier(): PerfTier {
  const [tier] = useState<PerfTier>(detect)
  useEffect(() => {
    // 预留：可根据实际帧率动态降级
  }, [])
  return tier
}

export const TIER_CONFIG = {
  high: { stars: 2600, dpr: [1, 2] as [number, number], segments: 96, particleSize: 0.024 },
  medium: { stars: 1400, dpr: [1, 1.5] as [number, number], segments: 64, particleSize: 0.03 },
  low: { stars: 600, dpr: [1, 1] as [number, number], segments: 40, particleSize: 0.038 },
}
