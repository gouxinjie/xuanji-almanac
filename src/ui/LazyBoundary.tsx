import { Component, Suspense, lazy, type ComponentType, type ReactNode } from 'react'
import { LoadingOrb } from './LoadingOrb'

export function createLazy<T extends ComponentType<unknown>>(
  loader: () => Promise<{ default: T }>,
) {
  return lazy(() => loadWithRetry(loader))
}

/** 分包偶发失败（弱网抖动、发布后旧 chunk 404）时重试一次，避免一次抖动就让星盘整个会话都缺 */
async function loadWithRetry<T>(loader: () => Promise<T>, delay = 400): Promise<T> {
  try {
    return await loader()
  } catch {
    await new Promise((resolve) => setTimeout(resolve, delay))
    return loader()
  }
}

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
  onError?: () => void
}

interface ErrorBoundaryState {
  failed: boolean
}

/**
 * 场景级错误边界：WebGL 不可用（真机低端机、WebView 省电模式等）或分包加载失败时
 * Canvas 会直接 throw，若无人接住会冒泡到根节点把整页卸载成白屏。
 * 这里兜住错误，让页面其余部分继续渲染。
 */
class SceneErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('[scene] 三维场景加载失败，已降级为静态背景', error)
    this.props.onError?.()
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children
  }
}

export function LazyBoundary({
  children,
  fallback,
  onError,
}: {
  children: ReactNode
  fallback?: ReactNode
  onError?: () => void
}) {
  return (
    <SceneErrorBoundary fallback={null} onError={onError}>
      <Suspense fallback={fallback ?? <DefaultFallback />}>{children}</Suspense>
    </SceneErrorBoundary>
  )
}

function DefaultFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <LoadingOrb />
    </div>
  )
}
