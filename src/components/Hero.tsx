import { motion } from 'framer-motion'
import { Calendar, MapPin, ChevronDown } from 'lucide-react'
import { heroData } from '../data/report-data'

const EASE_OUT = [0, 0, 0.2, 1] as const

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_OUT } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center hero-dot-pattern overflow-hidden"
    >
      {/* 상하 그라데이션 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c]/80 via-transparent to-[#111827] pointer-events-none" />
      {/* 좌우 비네팅 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#0a0f1c_100%)] pointer-events-none" />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* 행사명 뱃지 */}
        <motion.div variants={item}>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#06b6d4] border border-[#06b6d4]/40 rounded-full px-5 py-2 mb-8 bg-[#06b6d4]/5">
            {heroData.eventName}
          </span>
        </motion.div>

        {/* 메인 타이틀 */}
        <motion.h1
          variants={item}
          className="font-display text-7xl sm:text-8xl lg:text-9xl font-black text-white mb-4 leading-none tracking-tight"
        >
          {heroData.title}
        </motion.h1>

        {/* 서브타이틀 */}
        <motion.p
          variants={item}
          className="text-xl sm:text-2xl text-[#94a3b8] font-medium mb-10 leading-relaxed"
        >
          {heroData.subtitle}
        </motion.p>

        {/* 날짜 · 장소 뱃지 */}
        <motion.div variants={item} className="flex flex-wrap gap-3 justify-center">
          <span className="flex items-center gap-2 bg-[#1a2332] border border-[#1e293b] rounded-full px-5 py-2.5 text-sm text-[#f1f5f9] font-medium">
            <Calendar size={14} className="text-[#3b82f6]" />
            {heroData.date}
          </span>
          <span className="flex items-center gap-2 bg-[#1a2332] border border-[#1e293b] rounded-full px-5 py-2.5 text-sm text-[#f1f5f9] font-medium">
            <MapPin size={14} className="text-[#3b82f6]" />
            {heroData.venue}
          </span>
        </motion.div>
      </motion.div>

      {/* 스크롤 유도 bounce */}
      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2 text-[#94a3b8]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <span className="text-xs tracking-[0.25em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}
