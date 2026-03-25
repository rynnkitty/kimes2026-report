import { motion } from 'framer-motion'
import { Zap, Layers, Cloud } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { overviewPoints } from '../data/report-data'

const EASE_OUT = [0, 0, 0.2, 1] as const

const POINT_ICONS: LucideIcon[] = [Zap, Layers, Cloud]
const ICON_COLORS = ['text-[#f59e0b]', 'text-[#3b82f6]', 'text-[#06b6d4]']
const ICON_BG = ['bg-[#f59e0b]/10', 'bg-[#3b82f6]/10', 'bg-[#06b6d4]/10']

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
}

export default function Overview() {
  return (
    <section id="overview" className="py-24 px-4 bg-[#111827]">
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#3b82f6] mb-3 block">
            Section 01
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10">전체 분위기</h2>

          {/* 핵심 화두 인용 */}
          <div className="relative inline-block max-w-2xl">
            <span className="absolute -top-4 -left-2 text-6xl text-[#3b82f6]/20 font-serif leading-none select-none">"</span>
            <p className="text-2xl sm:text-3xl font-bold text-[#f1f5f9] leading-snug px-6">
              AI를 얼마나 실용화했느냐
            </p>
            <span className="absolute -bottom-8 -right-0 text-6xl text-[#3b82f6]/20 font-serif leading-none select-none">"</span>
          </div>
          <p className="mt-6 text-[#94a3b8] text-base">
            KIMES 2026 최대 화두 — 개념 제시에서 실제 출시 단계로 전환
          </p>
        </motion.div>

        {/* 3개 포인트 카드 그리드 */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {overviewPoints.map((point, index) => {
            const Icon = POINT_ICONS[index]
            return (
              <motion.div
                key={point.id}
                variants={cardVariants}
                className="bg-[#1a2332] border border-[#1e293b] rounded-2xl p-6 hover:bg-[#1f2b3d] hover:border-[#2a3a52] transition-colors duration-200 group"
              >
                <div className={`w-11 h-11 rounded-xl ${ICON_BG[index]} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200`}>
                  <Icon size={20} className={ICON_COLORS[index]} />
                </div>
                <h3 className="text-base font-bold text-white mb-3 leading-snug">
                  {point.headline}
                </h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
