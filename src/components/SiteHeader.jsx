import { useEffect, useRef, useState } from 'react'
import {
  applyDropdownData,
  primaryNavItems,
  trendingSearches,
  utilityCseResources,
  utilityEngineeringResources,
} from '../data/siteData'
import {
  ChevronIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  WashULogo,
} from './Icons'
import './SiteHeader.css'

export default function SiteHeader({ onToggleDiff }) {
  const [activeUtility, setActiveUtility] = useState(null)
  const [activeMegaId, setActiveMegaId] = useState(null)
  const [expandedSubMenus, setExpandedSubMenus] = useState({})
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const headerRef = useRef(null)
  const primaryBarRef = useRef(null)
  const searchInputRef = useRef(null)
  const hoverTimerRef = useRef(null)
  const lastPointerRef = useRef(null)

  useEffect(() => {
    document.body.classList.toggle('locked', mobileMenuOpen)
    return () => {
      document.body.classList.remove('locked')
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [searchOpen])

  useEffect(() => {
    function recordPointer(event) {
      if (typeof event.clientX === 'number' && typeof event.clientY === 'number') {
        lastPointerRef.current = { x: event.clientX, y: event.clientY }
      }
    }

    function handleDocumentClick(event) {
      recordPointer(event)
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveUtility(null)
        setActiveMegaId(null)
        setSearchOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setActiveUtility(null)
        setActiveMegaId(null)
        setSearchOpen(false)
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('mousemove', recordPointer, { passive: true })
    window.addEventListener('wheel', recordPointer, { passive: true })
    document.addEventListener('mousedown', handleDocumentClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('mousemove', recordPointer)
      window.removeEventListener('wheel', recordPointer)
      document.removeEventListener('mousedown', handleDocumentClick)
      document.removeEventListener('keydown', handleKeyDown)
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current)
      }
    }
  }, [])

  function isMegaInputFocused() {
    const primaryEl = primaryBarRef.current
    const activeEl = document.activeElement
    if (!primaryEl || !activeEl || activeEl.tagName !== 'INPUT') {
      return false
    }
    const openMegaEl = primaryEl.querySelector(
      '.menu-item.show .menu-item-mega-menu'
    )
    return Boolean(openMegaEl && openMegaEl.contains(activeEl))
  }

  useEffect(() => {
    if (!activeMegaId) {
      return undefined
    }

    function closeIfScrolledOutOfMenu() {
      if (!window.matchMedia('(min-width: 1020px)').matches) {
        return
      }

      const primaryEl = primaryBarRef.current
      if (!primaryEl) {
        return
      }

      const openMegaEl = primaryEl.querySelector(
        '.menu-item.show .menu-item-mega-menu'
      )
      const pRect = primaryEl.getBoundingClientRect()
      const mRect = openMegaEl ? openMegaEl.getBoundingClientRect() : null

      const lowestEdge = mRect ? Math.max(pRect.bottom, mRect.bottom) : pRect.bottom
      if (lowestEdge <= 0) {
        if (hoverTimerRef.current) {
          clearTimeout(hoverTimerRef.current)
        }
        if (isMegaInputFocused() && document.activeElement instanceof HTMLElement) {
          document.activeElement.blur()
        }
        setActiveMegaId(null)
        return
      }

      if (isMegaInputFocused()) {
        return
      }

      const pointer = lastPointerRef.current
      if (!pointer) {
        return
      }

      const inPrimary =
        pointer.x >= pRect.left &&
        pointer.x <= pRect.right &&
        pointer.y >= pRect.top &&
        pointer.y <= pRect.bottom

      const inMega = mRect
        ? pointer.x >= mRect.left &&
          pointer.x <= mRect.right &&
          pointer.y >= mRect.top &&
          pointer.y <= mRect.bottom
        : false

      if (!inPrimary && !inMega) {
        if (hoverTimerRef.current) {
          clearTimeout(hoverTimerRef.current)
        }
        setActiveMegaId(null)
      }
    }

    window.addEventListener('scroll', closeIfScrolledOutOfMenu, { passive: true })
    return () => {
      window.removeEventListener('scroll', closeIfScrolledOutOfMenu)
    }
  }, [activeMegaId])

  function resetAllMenus() {
    setActiveUtility(null)
    setActiveMegaId(null)
    setExpandedSubMenus({})
    setMobileMenuOpen(false)
    setSearchOpen(false)
  }

  function handleUtilityToggle(which) {
    setActiveMegaId(null)
    setSearchOpen(false)
    setActiveUtility((prev) => (prev === which ? null : which))
  }

  function handleMobileMenuToggle() {
    if (mobileMenuOpen) {
      resetAllMenus()
    } else {
      setActiveUtility(null)
      setSearchOpen(false)
      setMobileMenuOpen(true)
    }
  }

  function handleSearchToggle() {
    setActiveUtility(null)
    setActiveMegaId(null)
    setMobileMenuOpen(false)
    setSearchOpen((prev) => !prev)
  }

  function handleTopLevelToggle(event, itemId) {
    event.preventDefault()
    event.stopPropagation()
    setActiveUtility(null)
    setSearchOpen(false)
    setActiveMegaId((prev) => (prev === itemId ? null : itemId))
  }

  function handleTopLevelMouseEnter(itemId) {
    if (!window.matchMedia('(min-width: 1020px)').matches) {
      return
    }
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
    }
    hoverTimerRef.current = setTimeout(() => {
      const primaryEl = primaryBarRef.current
      const pointer = lastPointerRef.current
      if (primaryEl && pointer) {
        const rect = primaryEl.getBoundingClientRect()
        const stillInsideHeader =
          pointer.x >= rect.left &&
          pointer.x <= rect.right &&
          pointer.y >= rect.top &&
          pointer.y <= rect.bottom
        if (!stillInsideHeader) {
          return
        }
      }
      if (
        itemId !== activeMegaId &&
        isMegaInputFocused() &&
        document.activeElement instanceof HTMLElement
      ) {
        document.activeElement.blur()
      }
      setActiveUtility(null)
      setSearchOpen(false)
      setActiveMegaId(itemId)
    }, 160)
  }

  function handleTopLevelMouseLeave() {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
    }
  }

  function handlePrimaryBarMouseLeave(event) {
    if (!window.matchMedia('(min-width: 1020px)').matches) {
      return
    }
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
    }
    if (isMegaInputFocused() || event.relatedTarget === null) {
      return
    }
    if (activeMegaId) {
      setActiveMegaId(null)
    }
  }

  function toggleSubMenu(subId) {
    setExpandedSubMenus((prev) => ({
      ...prev,
      [subId]: !prev[subId],
    }))
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    const trimmed = searchQuery.trim()
    const command = trimmed.toLowerCase()
    if (command === 'showdiff') {
      if (onToggleDiff) {
        onToggleDiff()
      }
      setSearchQuery('')
      setSearchOpen(false)
      return
    }
    if (command === 'original') {
      window.open(
        'https://cse.washu.edu/academics/graduate/MS-in-Computer-Science.html',
        '_blank',
        'noopener,noreferrer'
      )
      setSearchQuery('')
      setSearchOpen(false)
      return
    }
    const targetUrl = trimmed
      ? `https://engineering.washu.edu/search.html?cludoquery=${encodeURIComponent(trimmed)}`
      : 'https://engineering.washu.edu/search.html'
    window.location.href = targetUrl
  }

  const headerClassNames = [
    'site-header',
    'pjax-header',
    mobileMenuOpen ? 'show-menu' : '',
    searchOpen ? 'show-search' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClassNames} ref={headerRef}>
      <nav aria-label="Skip link">
        <a className="sr-only skip-link" href="#swup">
          Skip to content
        </a>
      </nav>

      {/* Transparent Page Overlay for Open Desktop Mega-Menu */}
      <div
        className={`menu-item-mega-menu-bg ${activeMegaId ? 'is-visible' : ''}`}
        onMouseEnter={() => {
          if (window.matchMedia('(min-width: 1020px)').matches) {
            if (isMegaInputFocused()) {
              return
            }
            if (hoverTimerRef.current) {
              clearTimeout(hoverTimerRef.current)
            }
            setActiveMegaId(null)
          }
        }}
        onClick={() => {
          if (isMegaInputFocused() && document.activeElement instanceof HTMLElement) {
            document.activeElement.blur()
          }
          setActiveMegaId(null)
        }}
      />

      {/* Top Utility Bar */}
      <div className="site-header__utility">
        <div className="site-header__utility-inner">
          <a
            aria-label="Washington University home page"
            className="wustl-home"
            href="https://washu.edu/"
          >
            <WashULogo />
          </a>

          <div className="site-header-utility-toggles">
            {/* Resources Dropdown */}
            <div
              className={`site-header-utility-menu js-toggle-wrap ${
                activeUtility === 'info' ? 'show' : ''
              }`}
            >
              <button
                type="button"
                className="utility-menu-toggle"
                aria-expanded={activeUtility === 'info'}
                aria-controls="utility-info-dropdown"
                onClick={() => handleUtilityToggle('info')}
              >
                <span className="title diff-highlight" id="infoFor">
                  Resources
                </span>
                <ChevronIcon className="chevron-icon" />
              </button>

              <nav
                id="utility-info-dropdown"
                aria-labelledby="infoFor"
                className="utility-menu-dropdown utility-menu"
              >
                <p className="menu-header">CSE resources</p>
                <ul>
                  {utilityCseResources.map((link) => (
                    <li key={link.label}>
                      <a className="action" href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <hr />
                <p className="menu-header">Engineering resources</p>
                <ul>
                  {utilityEngineeringResources.map((link) => (
                    <li key={link.label}>
                      <a className="action" href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Apply Now Dropdown */}
            <div
              className={`site-header-utility-apply js-toggle-wrap ${
                activeUtility === 'apply' ? 'show' : ''
              }`}
            >
              <button
                type="button"
                className="apply-menu-toggle"
                aria-expanded={activeUtility === 'apply'}
                aria-controls="utility-apply-dropdown"
                onClick={() => handleUtilityToggle('apply')}
              >
                Apply Now!
              </button>

              <div id="utility-apply-dropdown" className="apply-dropdown">
                <img
                  alt=""
                  height="315"
                  loading="lazy"
                  src={applyDropdownData.image}
                  width="473"
                />
                <div className="text">
                  <p className="apply-dropdown-headline" id="applyMenu">
                    {applyDropdownData.headline}
                  </p>
                  <nav aria-labelledby="applyMenu" className="apply-menu">
                    <ul>
                      {applyDropdownData.links.map((item) => (
                        <li key={item.label}>
                          <a href={item.href}>{item.label}</a>
                        </li>
                      ))}
                    </ul>
                    <a className="gradNote" href={applyDropdownData.gradNote.href}>
                      {applyDropdownData.gradNote.label}
                    </a>
                  </nav>
                </div>
                <button
                  type="button"
                  aria-label="Close Apply Dropdown"
                  className="button-close"
                  onClick={() => setActiveUtility(null)}
                >
                  <CloseIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Branding + Navigation Bar */}
      <div
        className="site-header__primary"
        ref={primaryBarRef}
        onMouseLeave={handlePrimaryBarMouseLeave}
      >
        <div className="site-header__primary-inner">
          <button
            type="button"
            aria-label="Primary Menu"
            aria-expanded={mobileMenuOpen}
            className="menu-toggle"
            onClick={handleMobileMenuToggle}
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>

          <div className="site-header-branding">
            <a
              className="site-header-branding__main"
              href="https://cse.washu.edu/index.html"
            >
              Computer Science &amp; Engineering
            </a>
            <div className="site-header-branding__parent diff-highlight">
              <a href="https://engineering.washu.edu/">
                McKelvey School of Engineering
              </a>
            </div>
          </div>

          <div className="site-header__nav">
            <nav
              aria-label="main"
              className={`primary-menu ${activeMegaId ? 'show-bg' : ''}`}
            >
              <ul className="menu">
                {primaryNavItems.map((navItem) => {
                  const isOpen = activeMegaId === navItem.id
                  return (
                    <li
                      key={navItem.id}
                      className={[
                        'menu-item',
                        navItem.selected ? 'nav_selected' : '',
                        isOpen ? 'show' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      <div
                        className="menu-item-top-row"
                        onMouseEnter={() => handleTopLevelMouseEnter(navItem.id)}
                        onMouseLeave={handleTopLevelMouseLeave}
                      >
                        <a className="menu-item-top-level" href={navItem.href}>
                          {navItem.label}
                        </a>
                        <button
                          type="button"
                          className="menu-item-arrow-btn"
                          aria-label={`Toggle ${navItem.label} submenu`}
                          aria-expanded={isOpen}
                          onClick={(event) => handleTopLevelToggle(event, navItem.id)}
                        >
                          <ChevronIcon className="chevron-icon" />
                        </button>
                      </div>

                      <div className="menu-item-mega-menu">
                        <div className="menu-item-mega-inner">
                          {/* Mega-menu Aside */}
                          {navItem.aside.type === 'image' && (
                            <img
                              alt=""
                              className="menu-item-aside type-image"
                              height="450"
                              loading="lazy"
                              src={navItem.aside.src}
                              width="300"
                            />
                          )}

                          {navItem.aside.type === 'search' && (
                            <div className="menu-item-aside type-search">
                              <div className="menu-item-search">
                                <p className="aside-heading">{navItem.aside.prompt}</p>
                                <form
                                  action={navItem.aside.action}
                                  className="search-form"
                                  method="get"
                                >
                                  <label className="search-label">
                                    <span className="sr-only">
                                      Search Engineering Faculty
                                    </span>
                                    <input name="dept" type="hidden" value="cse" />
                                    <input
                                      aria-label="Search CSE Faculty"
                                      className="search-field"
                                      name="search"
                                      placeholder="Search CSE Faculty"
                                      type="search"
                                    />
                                  </label>
                                  <button
                                    type="submit"
                                    aria-label="Submit"
                                    className="search-submit"
                                  >
                                    <SearchIcon />
                                  </button>
                                </form>
                                <a className="action" href={navItem.aside.directoryHref}>
                                  {navItem.aside.directoryLabel}
                                </a>
                              </div>
                            </div>
                          )}

                          {navItem.aside.type === 'news' && (
                            <div className="menu-item-aside type-news-events">
                              <p className="aside-heading">{navItem.aside.heading}</p>
                              <article
                                aria-labelledby="topnavnewsID"
                                className="news__teaser"
                              >
                                <a
                                  className="news__teaser-header"
                                  href={navItem.aside.href}
                                  rel="bookmark noopener noreferrer"
                                  target="_blank"
                                >
                                  <img
                                    alt=""
                                    height="177"
                                    loading="lazy"
                                    src={navItem.aside.image}
                                    width="266"
                                  />
                                  <p className="fakeh3" id="topnavnewsID">
                                    {navItem.aside.title}
                                  </p>
                                  <p className="news__teaser-desc">
                                    {navItem.aside.description}
                                  </p>
                                </a>
                                <div className="news__meta news__teaser-meta">
                                  <time className="news__date">
                                    {navItem.aside.date}
                                  </time>
                                </div>
                              </article>
                            </div>
                          )}

                          {/* Mega-menu Main Links */}
                          <div className="menu-item-main">
                            <div className="menu-item-header">
                              <p className="menu-item-title">
                                <a className="action" href={navItem.href}>
                                  {navItem.label}
                                </a>
                              </p>
                              <p className="menu-item-headline">{navItem.headline}</p>
                            </div>

                            <ul className={`menu-item-sub-menu col${navItem.columns}`}>
                              {navItem.items.map((subItem) => {
                                const hasChildren = Boolean(subItem.children?.length)
                                const subOpen =
                                  hasChildren && Boolean(expandedSubMenus[subItem.id])

                                return (
                                  <li
                                    key={subItem.label}
                                    className={subOpen ? 'sub-open' : ''}
                                  >
                                    <div className="second-level-row">
                                      {subItem.href ? (
                                        <a
                                          className="menu-item-second-level"
                                          href={subItem.href}
                                          target={subItem.external ? '_blank' : undefined}
                                          rel={
                                            subItem.external
                                              ? 'noopener noreferrer'
                                              : undefined
                                          }
                                        >
                                          {subItem.label}
                                        </a>
                                      ) : (
                                        <button
                                          type="button"
                                          className="menu-item-second-level menu-item-second-level--button"
                                          aria-expanded={subOpen}
                                          onClick={() => toggleSubMenu(subItem.id)}
                                        >
                                          {subItem.label}
                                        </button>
                                      )}

                                      {hasChildren && (
                                        <button
                                          type="button"
                                          className="second-level-toggle"
                                          aria-label={`Toggle ${subItem.label}`}
                                          aria-expanded={subOpen}
                                          onClick={() => toggleSubMenu(subItem.id)}
                                        >
                                          <ChevronIcon className="chevron-icon" />
                                        </button>
                                      )}
                                    </div>

                                    {hasChildren && (
                                      <ul
                                        className={`menu-item-second-level__sub-menu ${
                                          subOpen ? 'is-expanded' : ''
                                        }`}
                                      >
                                        {subItem.children.map((thirdItem) => (
                                          <li key={thirdItem.label}>
                                            <a
                                              className="menu-item-third-level"
                                              href={thirdItem.href}
                                            >
                                              {thirdItem.label}
                                            </a>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </li>
                                )
                              })}
                            </ul>
                          </div>

                          <button
                            type="button"
                            className="button-close mega-close"
                            onClick={() => setActiveMegaId(null)}
                          >
                            <CloseIcon />
                            <span className="button-close__text">Main Menu</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* Mobile Drawer Secondary Menus */}
            <nav aria-labelledby="audienceTrack" className="secondary-menu">
              <p id="audienceTrack" className="secondary-menu__heading">
                Don&apos;t know where to start?
              </p>
              <ul>
                {utilityEngineeringResources.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="applyNow" className="secondary-menu secondary-menu--warm">
              <p id="applyNow" className="secondary-menu__heading">
                Start your application today
              </p>
              <ul>
                {applyDropdownData.links.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
              <a
                className="secondary-menu__grad-note"
                href={applyDropdownData.gradNote.href}
              >
                {applyDropdownData.gradNote.label}
              </a>
            </nav>
          </div>

          {/* Search Toggle Button */}
          <button
            type="button"
            aria-label={searchOpen ? 'Close Search' : 'Expand Search'}
            aria-expanded={searchOpen}
            className="search-toggle"
            onClick={handleSearchToggle}
          >
            {searchOpen ? <CloseIcon /> : <SearchIcon />}
          </button>
        </div>

        {/* Expandable Search Drawer */}
        <div className="site-header__search">
          <div className="site-header__search-inner">
            <form
              className="search-form cludo-search-input-form"
              id="cludo-search-input"
              role="search"
              onSubmit={handleSearchSubmit}
            >
              <label className="search-label">
                <span className="sr-only">Search</span>
                <input
                  ref={searchInputRef}
                  aria-label="Search our website"
                  autoComplete="off"
                  className="search-field"
                  name="search"
                  placeholder="What can we help you find?"
                  title="Search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </label>
              <button
                aria-label="Search"
                className="search-submit"
                title="Search"
                type="submit"
              >
                <SearchIcon />
              </button>
            </form>

            <div className="site-header-search-trending">
              <p className="trending-heading">Trending Searches</p>
              <ul>
                {trendingSearches.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
