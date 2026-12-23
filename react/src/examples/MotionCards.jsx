import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'

const items = ['儀表板', '報表', '設定', '通知', '成員', '帳單']

// hover 浮起、按下縮小、點擊展開詳情（layoutId 共享版面動畫）
export default function MotionCards() {
  const [open, setOpen] = useState(null)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 14 }}>
      {items.map((t) => (
        <motion.button key={t} layoutId={t} onClick={() => setOpen(t)}
          whileHover={{ y: -6, scale: 1.03 }} whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          style={{ height: 110, borderRadius: 14, border: '1px solid #ddd', background: '#fff', fontSize: 18 }}>
          {t}
        </motion.button>
      ))}
      <AnimatePresence>
        {open && (
          <motion.div layoutId={open} onClick={() => setOpen(null)}
            style={{ position: 'fixed', inset: '20%', background: '#7cc4ff', borderRadius: 24, display: 'grid', placeItems: 'center', fontSize: 32, zIndex: 10 }}>
            {open}（點擊關閉）
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
