import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { createLazy, LazyBoundary } from './ui/LazyBoundary'
import { SceneLoader } from './ui/SceneLoader'
import { Header } from './ui/Header'
import { Home } from './pages/Home'
import { Terms } from './pages/Terms'
import { Auspicious } from './pages/Auspicious'
import { Bazi } from './pages/Bazi'
import { Details } from './pages/Details'

const SceneCanvas = createLazy(() => import('./scene/SceneCanvas').then((m) => ({ default: m.SceneCanvas })))

function Shell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  // 只有首页挂载 3D；离开时延迟卸载，让淡出动画走完，避免切页硬闪
  const [sceneOn, setSceneOn] = useState(isHome)

  useEffect(() => {
    if (isHome) {
      setSceneOn(true)
      return
    }
    const t = setTimeout(() => setSceneOn(false), 240)
    return () => clearTimeout(t)
  }, [isHome])

  return (
    <>
      {sceneOn && (
        <div
          className="pointer-events-none absolute left-0 right-0 top-0 z-0 h-[500px] transition-opacity duration-200"
          style={{ opacity: isHome ? 1 : 0 }}
          aria-hidden="true"
        >
          <LazyBoundary fallback={isHome ? <SceneLoader /> : <></>}>
            <SceneCanvas />
          </LazyBoundary>
        </div>
      )}
      <div className="relative z-10 min-h-screen">
        <Header />
        <main className="max-w-[440px] mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/auspicious" element={<Auspicious />} />
            <Route path="/bazi" element={<Bazi />} />
            <Route path="/details" element={<Details />} />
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
