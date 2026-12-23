import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCards, Keyboard, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-cards'
import 'swiper/css/pagination'

const colors = ['#7cc4ff', '#ffcc66', '#6ee7a8', '#ff8fa3', '#c3a6ff']

export default function SwiperCards() {
  return (
    <Swiper effect="cards" grabCursor keyboard pagination={{ clickable: true }}
      modules={[EffectCards, Keyboard, Pagination]} style={{ width: 260, height: 320 }}>
      {colors.map((c, i) => (
        <SwiperSlide key={c} style={{ background: c, borderRadius: 18, display: 'grid', placeItems: 'center', fontSize: 24, fontWeight: 700 }}>
          卡片 {i + 1}
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
