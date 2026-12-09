import { useEffect, useRef, useState } from 'react'
import { pageNavigationTree } from '../data/siteData'
import { ChevronIcon } from './Icons'
import './MobilePageNav.css'

function MobileTreeBranch({
  node,
  activeAnchor,
  expandedNodes,
  onToggleNode,
  onSelectLink,
}) {
  const hasChildren = Boolean(node.children?.length)
  const isExpanded = hasChildren ? expandedNodes[node.id] !== false : false
  const isActive = activeAnchor === node.href

  return (
    <li className="mobile-tree-node">
      <div className="mobile-tree-node__row">
        <a
          href={node.href}
          className={`mobile-tree-node__link ${isActive ? 'is-active' : ''}`}
          onClick={() => onSelectLink(node.href)}
        >
          {node.label}
        </a>
        {hasChildren && (
          <button
            type="button"
            className={`mobile-tree-node__toggle ${isExpanded ? 'is-open' : ''}`}
            aria-label={`Toggle ${node.label} subheadings`}
            aria-expanded={isExpanded}
            onClick={() => onToggleNode(node.id)}
          >
            <ChevronIcon className="mobile-tree-chevron" />
          </button>
        )}
      </div>

      {hasChildren && isExpanded && (
        <ul className="mobile-tree-children">
          {node.children.map((child) => (
            <MobileTreeBranch
              key={child.href}
              node={child}
              activeAnchor={activeAnchor}
              expandedNodes={expandedNodes}
              onToggleNode={onToggleNode}
              onSelectLink={onSelectLink}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

function findLabelByHref(nodes, targetHref) {
  for (const node of nodes) {
    if (node.href === targetHref) {
      return node.label
    }
    if (node.children) {
      const match = findLabelByHref(node.children, targetHref)
      if (match) {
        return match
      }
    }
  }
  return null
}

export default function MobilePageNav({ activeAnchor, onSelectAnchor }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isFloating, setIsFloating] = useState(false)
  const [expandedNodes, setExpandedNodes] = useState({
    'nav-general-requirements': true,
    'nav-5000-coursework': true,
    'nav-masters-capstone': true,
    'nav-progress-report': true,
  })

  const containerRef = useRef(null)

  useEffect(() => {
    function updateFloatingState() {
      const el = containerRef.current
      if (!el) {
        return
      }
      const rect = el.getBoundingClientRect()
      setIsFloating(window.scrollY > 10 && rect.top <= 1)
    }

    function handleOutsideClick(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    updateFloatingState()
    window.addEventListener('scroll', updateFloatingState, { passive: true })
    window.addEventListener('resize', updateFloatingState, { passive: true })
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('scroll', updateFloatingState)
      window.removeEventListener('resize', updateFloatingState)
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  function handleToggleNode(nodeId) {
    setExpandedNodes((prev) => ({
      ...prev,
      [nodeId]: prev[nodeId] === false,
    }))
  }

  function handleSelectLink(href) {
    onSelectAnchor(href)
    setIsOpen(false)
  }

  const currentSectionLabel =
    findLabelByHref(pageNavigationTree, activeAnchor) ||
    'General Degree Requirements'

  const wrapperClasses = [
    'mobile-page-nav',
    'diff-highlight',
    isFloating ? 'is-floating' : '',
    isOpen ? 'is-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={wrapperClasses} ref={containerRef}>
      <div className="mobile-page-nav__bar">
        <button
          type="button"
          className="mobile-page-nav__trigger"
          aria-expanded={isOpen}
          aria-controls="mobile-on-this-page-panel"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="mobile-page-nav__summary">
            <span className="mobile-page-nav__title">On This Page</span>
            <span className="mobile-page-nav__active-section">
              {currentSectionLabel}
            </span>
          </span>
          <ChevronIcon className="mobile-page-nav__chevron" />
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-on-this-page-panel"
          aria-label="Mobile page section navigation"
          className="mobile-page-nav__dropdown"
        >
          <ul className="mobile-tree-root">
            {pageNavigationTree.map((node) => (
              <MobileTreeBranch
                key={node.href}
                node={node}
                activeAnchor={activeAnchor}
                expandedNodes={expandedNodes}
                onToggleNode={handleToggleNode}
                onSelectLink={handleSelectLink}
              />
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}
