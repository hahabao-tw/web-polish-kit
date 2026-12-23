import { lazy, Suspense } from 'react'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import MotionCards from './examples/MotionCards.jsx'
import SwiperCards from './examples/SwiperCards.jsx'

// ReactLenis root：整頁平滑捲動（lenis/react 隨 lenis@1.3.32 發布）
// three.js 很大：用 lazy() 拆成獨立 chunk，捲到前不必等它下載
const R3FScene = lazy(() => import('./examples/R3FScene.jsx'))

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1 }}>
      <main style={{ maxWidth: 960, margin: '0 auto', padding: 24, fontFamily: 'system-ui, "Noto Sans TC", sans-serif' }}>
        <h1>web-polish-kit（React）</h1>
        <section><h2>Motion：彈簧卡片</h2><MotionCards /></section>
        <section><h2>React Three Fiber：3D 場景</h2><Suspense fallback={<div style={{ height: 360 }}>載入 3D 場景…</div>}><R3FScene /></Suspense></section>
        <section><h2>Swiper React：卡片輪播</h2><SwiperCards /></section>
      </main>
    </ReactLenis>
  )
}
