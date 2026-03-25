import { motion } from 'framer-motion'
import { Mic, ClipboardList, BarChart2, Cloud } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { trendSection } from '../data/report-data'

const EASE_OUT = [0, 0, 0.2, 1] as const

const ICONS: LucideIcon[] = [Mic, ClipboardList, BarChart2, Cloud]
const COLORS = [
  { text: 'text-[#3b82f6]', bg: 'bg-[#3b82f6]/10', border: 'border-[#3b82f6]/20' },
  { text: 'text-[#06b6d4]', bg: 'bg-[#06b6d4]/10', border: 'border-[#06b6d4]/20' },
  { text: 'text-[#10b981]', bg: 'bg-[#10b981]/10', border: 'border-[#10b981]/20' },
  { text: 'text-[#f59e0b]', bg: 'bg-[#f59e0b]/10', border: 'border-[#f59e0b]/20' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
}

export default function Trends() {
  const keywords = trendSection.keyword.split(' + ')

  return (
    <section id="trends" className="py-24 px-4 bg-[#0d1422]">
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
            Section 02
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">EMR 핵심 트렌드</h2>

          {/* 키워드 뱃지 */}
          <div className="flex items-center justify-center gap-3 flex-wrap mb-5">
            <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] bg-clip-text text-transparent">
              {keywords[0]}
            </span>
            <span className="text-2xl text-[#475569] font-light">+</span>
            <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-[#06b6d4] to-[#22d3ee] bg-clip-text text-transparent">
              {keywords[1]}
            </span>
          </div>
          <p className="text-[#94a3b8] text-base max-w-lg mx-auto">
            {trendSection.keywordDescription}
          </p>
        </motion.div>

        {/* 트렌드 카드 2×2 그리드 */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {trendSection.items.map((item, index) => {
            const Icon = ICONS[index]
            const color = COLORS[index]
            return (
              <motion.div
                key={item.trend}
                variants={cardVariants}
                className={`bg-[#1a2332] border ${color.border} rounded-2xl p-6 hover:bg-[#1f2b3d] transition-colors duration-200 group`}
              >
                <div className={`w-11 h-11 rounded-xl ${color.bg} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200`}>
                  <Icon size={20} className={color.text} />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{item.trend}</h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
