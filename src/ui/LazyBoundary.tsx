import { Suspense, lazy, type ComponentType, type ReactNode } from 'react'
import { LoadingOrb } from './LoadingOrb'

export function createLazy<T extends ComponentType<unknown>>(
  loader: () => Promise<{ default: T }>,
) {
  return lazy(loader)
}

export function LazyBoundary({
  children,
  fallback,
}: {
  children: ReactNode
  fallback?: ReactNode
}) {
  return <Suspense fallback={fallback ?? <DefaultFallback />}>{children}</Suspense>
}

function DefaultFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <LoadingOrb />
    </div>
  )
}
