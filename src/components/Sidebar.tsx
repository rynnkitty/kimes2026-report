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

export default function Sidebar() {
  const activeId = useScrollSpy(SECTION_IDS)

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-56 z-40 px-4 py-8 justify-center bg-gray-950/70 backdrop-blur-md border-r border-gray-800/50">
      <p className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-6 px-2">
        목차
      </p>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-all text-left w-full group ${
                isActive
                  ? 'text-white'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <span
                className={`flex-shrink-0 w-0.5 h-4 rounded-full transition-all ${
                  isActive ? 'bg-blue-400' : 'bg-transparent group-hover:bg-slate-600'
                }`}
              />
              <span className={isActive ? 'font-semibold' : ''}>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
