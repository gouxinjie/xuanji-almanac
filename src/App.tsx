import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { createLazy, LazyBoundary } from './ui/LazyBoundary'
import { SceneLoader } from './ui/SceneLoader'
import { useCalendarStore } from './store/useCalendarStore'
import { Header } from './ui/Header'
import { Home } from './pages/Home'
import { Xiu } from './pages/Xiu'
import { Terms } from './pages/Terms'
import { Auspicious } from './pages/Auspicious'
import { Bazi } from './pages/Bazi'

const SceneCanvas = createLazy(() => import('./scene/SceneCanvas').then((m) => ({ default: m.SceneCanvas })))

function Shell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  // 只有首页挂载 3D；离开时延迟卸载，让淡出动画走完，避免切页硬闪
  const [sceneOn, setSceneOn] = useState(isHome)
  const setUiReady = useCalendarStore((s) => s.setUiReady)
  // 场景挂了也要放行，否则求签匾额会一直藏在 opacity:0 里
  const onSceneError = useCallback(() => setUiReady(true), [setUiReady])

  useEffect(() => {
    if (isHome) {
      setSceneOn(true)
      return
    }
    const t = setTimeout(() => setSceneOn(false), 240)
    return () => clearTimeout(t)
  }, [isHome])

  // 星盘只是装饰：加载过慢时也按时放行 UI，不让求签匾额无限期隐藏
  useEffect(() => {
    if (!isHome) return
    const t = setTimeout(() => setUiReady(true), 3000)
    return () => clearTimeout(t)
  }, [isHome, setUiReady])

  return (
    <>
      {sceneOn && (
        <div
          className="pointer-events-none absolute left-0 right-0 top-0 z-0 h-[500px] transition-opacity duration-200"
          style={{ opacity: isHome ? 1 : 0 }}
          aria-hidden="true"
        >
          {/* 夜空底衬：WebGL 不可用或画布合成失败时也不会露出白底 */}
          <div className="scene-backdrop absolute inset-0" />
          <LazyBoundary fallback={isHome ? <SceneLoader /> : <></>} onError={onSceneError}>
            <SceneCanvas />
          </LazyBoundary>
        </div>
      )}
      {/* 首页的内容层整体让开指针，星盘的拖拽才不会被透明区域挡住；
          真正的按钮/链接各自把 pointer-events 打开 */}
      <div className={`relative z-10 min-h-screen ${isHome ? 'pointer-events-none' : ''}`}>
        <Header />
        <main className={`max-w-[440px] mx-auto ${isHome ? 'pointer-events-none' : ''}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/xiu" element={<Xiu />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/auspicious" element={<Auspicious />} />
            <Route path="/bazi" element={<Bazi />} />
            {/* 详览已并入择吉页，旧链接回到择吉 */}
            <Route path="/details" element={<Navigate to="/auspicious" replace />} />
          </Routes>
        </main>
      </div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}
