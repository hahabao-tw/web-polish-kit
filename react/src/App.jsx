import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import MotionCards from './examples/MotionCards.jsx'
import R3FScene from './examples/R3FScene.jsx'
import SwiperCards from './examples/SwiperCards.jsx'

// ReactLenis root：整頁平滑捲動（lenis/react 隨 lenis@1.3.32 發布）
export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1 }}>
      <main style={{ maxWidth: 960, margin: '0 auto', padding: 24, fontFamily: 'system-ui, "Noto Sans TC", sans-serif' }}>
        <h1>web-polish-kit（React）</h1>
        <section><h2>Motion：彈簧卡片</h2><MotionCards /></section>
        <section><h2>React Three Fiber：3D 場景</h2><R3FScene /></section>
        <section><h2>Swiper React：卡片輪播</h2><SwiperCards /></section>
      </main>
    </ReactLenis>
  )
}
