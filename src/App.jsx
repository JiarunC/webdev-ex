import { useEffect, useState } from 'react'
import './App.css'
import MobilePageNav from './components/MobilePageNav'
import PageHero from './components/PageHero'
import ProgramContent from './components/ProgramContent'
import ProgramSidebar from './components/ProgramSidebar'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { pageNavigationTree } from './data/siteData'

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
]

function collectAnchors(nodes, result = []) {
  for (const node of nodes) {
    if (node.href) {
      result.push(node.href)
    }
    if (node.children) {
      collectAnchors(node.children, result)
    }
  }
  return result
}

const ALL_SECTION_ANCHORS = collectAnchors(pageNavigationTree)

function App() {
  const [showDiff, setShowDiff] = useState(false)
  const [activeAnchor, setActiveAnchor] = useState(
    () => window.location.hash || '#general-degree-requirements'
  )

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

  useEffect(() => {
    function updateActiveSectionOnScroll() {
      let current = ALL_SECTION_ANCHORS[0]
      for (const anchor of ALL_SECTION_ANCHORS) {
        const el = document.getElementById(anchor.slice(1))
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 110) {
            current = anchor
          }
        }
      }
      setActiveAnchor(current)
    }

    window.addEventListener('scroll', updateActiveSectionOnScroll, {
      passive: true,
    })
    return () => {
      window.removeEventListener('scroll', updateActiveSectionOnScroll)
    }
  }, [])

  function handleToggleDiff() {
    setShowDiff((prev) => !prev)
  }

  return (
    <div
      className={`page-wrapper page-multipurpose dept rebrand ${
        showDiff ? 'show-diff' : ''
      }`}
    >
      <SiteHeader onToggleDiff={handleToggleDiff} />
      <main className="layout" id="swup">
        <PageHero />
        <MobilePageNav
          activeAnchor={activeAnchor}
          onSelectAnchor={setActiveAnchor}
        />
        <div className="multipurpose">
          <ProgramContent />
          <ProgramSidebar
            activeAnchor={activeAnchor}
            onSelectAnchor={setActiveAnchor}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
