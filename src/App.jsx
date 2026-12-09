import { useEffect } from 'react'
import './App.css'
import PageHero from './components/PageHero'
import ProgramContent from './components/ProgramContent'
import ProgramSidebar from './components/ProgramSidebar'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
]

function App() {
  useEffect(() => {
    try {
      const currentUrl = new URL(window.location.href)
      let updated = false

      UTM_KEYS.forEach((key) => {
        const paramVal = currentUrl.searchParams.get(key)
        if (paramVal) {
          sessionStorage.setItem(`persist_${key}`, paramVal)
        } else {
          const savedVal = sessionStorage.getItem(`persist_${key}`)
          if (savedVal) {
            currentUrl.searchParams.set(key, savedVal)
            updated = true
          }
        }
      })

      if (updated) {
        window.history.replaceState({}, '', currentUrl.toString())
      }
    } catch {
      // Ignore storage restrictions in restricted browsing modes
    }
  }, [])

  return (
    <div className="page-wrapper page-multipurpose dept rebrand">
      <SiteHeader />
      <main className="layout" id="swup">
        <PageHero />
        <div className="multipurpose">
          <ProgramContent />
          <ProgramSidebar />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
