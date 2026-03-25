import { motion } from 'framer-motion'
import { otherSolutions } from '../data/report-data'

export default function OtherSolutions() {
  return (
    <section id="others" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">기타 AI 솔루션</h2>
          <div className="w-12 h-1 bg-blue-500 mb-10 rounded" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherSolutions.map((sol, i) => (
            <motion.div
              key={`${sol.company}-${sol.product}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="bg-gray-800 rounded-xl p-5 border border-gray-700 hover:border-blue-500/50 transition-colors"
            >
              <p className="text-lg font-bold text-white mb-1">{sol.company}</p>
              <p className="text-sm font-semibold text-blue-400 mb-3">{sol.product}</p>
              <p className="text-sm text-slate-300 leading-relaxed">{sol.keyContent}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
