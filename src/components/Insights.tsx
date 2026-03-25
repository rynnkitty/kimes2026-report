import { motion } from 'framer-motion'
import { insights } from '../data/report-data'

const BG_VARIANTS = [
  'bg-gradient-to-br from-blue-900/40 to-blue-950/60 border-blue-700/40',
  'bg-gradient-to-br from-indigo-900/40 to-indigo-950/60 border-indigo-700/40',
]

export default function Insights() {
  return (
    <section id="insights" className="py-20 bg-gray-950">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">시사점</h2>
          <div className="w-12 h-1 bg-blue-500 mb-10 rounded" />
        </motion.div>

        <div className="flex flex-col gap-6">
          {insights.map((insight, i) => (
            <motion.div
              key={insight.number}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl border p-7 ${BG_VARIANTS[i % BG_VARIANTS.length]}`}
            >
              <div className="flex items-start gap-5">
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300 font-bold text-lg">
                  {insight.number}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{insight.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
