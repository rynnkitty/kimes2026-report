import { motion } from 'framer-motion'
import { comparisonRows } from '../data/report-data'

const HEADERS = ['기능 영역', '이지스', '비트컴퓨터', '세나클', 'TNH']

function CellContent({ value }: { value: string }) {
  if (value === '❌') {
    return (
      <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-gray-700 text-gray-400">
        ❌
      </span>
    )
  }
  if (value.startsWith('✅')) {
    const label = value.slice(2).trim()
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-emerald-900/60 text-emerald-300 border border-emerald-700/50">
        ✅{label && <span>{label}</span>}
      </span>
    )
  }
  return <span className="text-sm text-slate-300">{value}</span>
}

export default function ComparisonTable() {
  return (
    <section id="comparison" className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">기능 관점 경쟁사 비교</h2>
          <div className="w-12 h-1 bg-blue-500 mb-10 rounded" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-x-auto rounded-xl border border-gray-800"
        >
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="bg-gray-800">
                {HEADERS.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-sm font-semibold text-slate-200 first:w-48"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={i % 2 === 0 ? 'bg-gray-900' : 'bg-gray-900/50'}
                >
                  <td className="px-4 py-3 text-sm font-medium text-slate-300 border-r border-gray-800">
                    {row.feature}
                  </td>
                  <td className="px-4 py-3"><CellContent value={row.egis} /></td>
                  <td className="px-4 py-3"><CellContent value={row.bit} /></td>
                  <td className="px-4 py-3"><CellContent value={row.senacle} /></td>
                  <td className="px-4 py-3"><CellContent value={row.tnh} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
