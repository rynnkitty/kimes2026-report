import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollSpy } from '../hooks/useScrollSpy'

interface NavItem {
  id: string
  label: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: '전체 분위기' },
  { id: 'trends', label: 'EMR 트렌드' },
  { id: 'egis', label: '이지스' },
  { id: 'bit', label: '비트컴퓨터' },
  { id: 'senacle', label: '세나클' },
  { id: 'tnh', label: 'TNH' },
  { id: 'comparison', label: '비교표' },
  { id: 'others', label: '기타 솔루션' },
  { id: 'insights', label: '시사점' },
]

const SECTION_IDS = NAV_ITEMS.map((n) => n.id)

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const activeId = useScrollSpy(SECTION_IDS)
  const activeLabel = NAV_ITEMS.find((n) => n.id === activeId)?.label ?? ''

  return (
    <div className="block lg:hidden fixed top-0 left-0 right-0 z-50">
      {/* 상단 바 */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-950/90 backdrop-blur-md border-b border-gray-800/60">
        <span className="text-xs font-semibold text-blue-400 tracking-wide">
          {activeLabel}
        </span>
        <button
          onClick={() => setOpen((v) => !v)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-gray-800 transition-colors"
          aria-label="메뉴"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* 드롭다운 메뉴 */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="bg-gray-950/95 backdrop-blur-md border-b border-gray-800/60 px-4 py-3 grid grid-cols-3 gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollTo(item.id)
                    setOpen(false)
                  }}
                  className={`px-3 py-2 rounded-lg text-sm text-left transition-colors ${
                    isActive
                      ? 'bg-blue-600/20 text-blue-300 font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
