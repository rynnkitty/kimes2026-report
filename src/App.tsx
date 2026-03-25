import Hero from './components/Hero'
import Overview from './components/Overview'
import Trends from './components/Trends'
import CompanySection from './components/CompanySection'
import ComparisonTable from './components/ComparisonTable'
import OtherSolutions from './components/OtherSolutions'
import Insights from './components/Insights'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import ScrollToTop from './components/ScrollToTop'
import { companies } from './data/report-data'

export default function App() {
  return (
    <>
      <Sidebar />
      <MobileNav />
      <main className="lg:ml-56">
        <Hero />
        <Overview />
        <Trends />
        {companies.map((company, i) => (
          <CompanySection key={company.id} data={company} dark={i % 2 === 0} />
        ))}
        <ComparisonTable />
        <OtherSolutions />
        <Insights />
        <Footer />
      </main>
      <ScrollToTop />
    </>
  )
}
