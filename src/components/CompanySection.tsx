import { motion } from 'framer-motion'
import type { CompanyData } from '../data/report-data'

const EASE_OUT = [0, 0, 0.2, 1] as const

// 회사별 액센트 컬러 (UI 설정)
const COMPANY_THEME: Record<string, { badge: string; noteBorder: string; noteBg: string; tag: string }> = {
  egis:    { badge: 'bg-[#3b82f6] text-white',  noteBorder: 'border-l-[#3b82f6]',  noteBg: 'bg-[#3b82f6]/5',  tag: 'text-[#3b82f6]' },
  bit:     { badge: 'bg-[#06b6d4] text-white',  noteBorder: 'border-l-[#06b6d4]',  noteBg: 'bg-[#06b6d4]/5',  tag: 'text-[#06b6d4]' },
  senacle: { badge: 'bg-[#10b981] text-white',  noteBorder: 'border-l-[#10b981]',  noteBg: 'bg-[#10b981]/5',  tag: 'text-[#10b981]' },
  tnh:     { badge: 'bg-[#f59e0b] text-[#1a1a1a]', noteBorder: 'border-l-[#f59e0b]', noteBg: 'bg-[#f59e0b]/5', tag: 'text-[#f59e0b]' },
}
const DEFAULT_THEME = COMPANY_THEME['egis']

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
}

interface Props {
  data: CompanyData
  dark?: boolean
}

export default function CompanySection({ data, dark = false }: Props) {
  const theme = COMPANY_THEME[data.id] ?? DEFAULT_THEME
  const bg = dark ? 'bg-[#0d1422]' : 'bg-[#111827]'

  return (
    <section id={data.id} className={`py-24 px-4 ${bg}`}>
      <div className="max-w-6xl mx-auto">
        {/* 회사 헤더 */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">{data.name}</h2>
          <p className="text-lg italic text-[#94a3b8] mb-3">"{data.slogan}"</p>
          <p className="text-sm text-[#64748b]">{data.description}</p>
        </motion.div>

        {/* 기능 카드 그리드 */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {data.features.map((feature) => (
            <motion.div
              key={feature.number}
              variants={cardVariants}
              className="bg-[#1a2332] border border-[#1e293b] rounded-xl p-5 hover:bg-[#1f2b3d] hover:border-[#2a3a52] transition-colors duration-200"
            >
              {/* 기능 헤더 */}
              <div className="flex items-start gap-3 mb-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full ${theme.badge} flex items-center justify-center text-sm font-bold leading-none`}>
                  {feature.number}
                </span>
                <h3 className="text-sm font-bold text-white leading-snug pt-1">{feature.title}</h3>
              </div>
              {/* 불릿 리스트 */}
              <ul className="space-y-1.5 pl-11">
                {feature.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#94a3b8] leading-relaxed">
                    <span className={`flex-shrink-0 mt-1.5 w-1 h-1 rounded-full ${theme.badge.split(' ')[0]}`} />
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* 비고(총평) 하이라이트 박스 */}
        <motion.div
          className={`border-l-4 ${theme.noteBorder} ${theme.noteBg} rounded-r-xl px-5 py-4 border border-[#1e293b]`}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 }}
        >
          <span className={`text-xs font-semibold uppercase tracking-widest ${theme.tag} block mb-1`}>총평</span>
          <p className="text-sm text-[#cbd5e1] leading-relaxed">{data.summary}</p>
        </motion.div>
      </div>
    </section>
  )
}
