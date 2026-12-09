import { useEffect, useState } from 'react'
import { breadcrumbsData, heroData } from '../data/siteData'
import './PageHero.css'

export default function PageHero() {
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const slideCount = heroData.images.length

  useEffect(() => {
    if (isPaused || slideCount <= 1) {
      return undefined
    }

    const timerId = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount)
    }, heroData.rotationIntervalMs)

    return () => {
      clearInterval(timerId)
    }
  }, [activeSlide, isPaused, slideCount])

  return (
    <header className="page_top_header images-1 position-right">
      <div className="page_top_header__inner">
        <nav aria-label="breadcrumbs" className="breadcrumbs">
          <ol>
            {breadcrumbsData.map((crumb) => (
              <li
                key={crumb.label}
                aria-current={crumb.current ? 'page' : undefined}
              >
                {crumb.current ? (
                  <span>{crumb.label}</span>
                ) : (
                  <a href={crumb.href}>{crumb.label}</a>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="page-header__grid">
          <div className="page-header__text">
            <h1 className="page-header__headline">{heroData.headline}</h1>
            <p className="page-header__desc">{heroData.description}</p>
          </div>

          <div className="page-header__image">
            <figure
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsPaused(false)
                }
              }}
            >
              <div className="hero-slideshow">
                {heroData.images.map((slide, index) => (
                  <img
                    key={slide.alt}
                    alt={slide.alt}
                    className={`hero-slideshow__img ${
                      index === activeSlide ? 'is-active' : ''
                    }`}
                    height="400"
                    src={slide.src}
                    width="600"
                  />
                ))}

                <div
                  className="hero-slideshow__indicators"
                  role="group"
                  aria-label="Campus photo slides"
                >
                  {heroData.images.map((slide, index) => (
                    <button
                      key={slide.alt}
                      type="button"
                      className={`hero-slideshow__bar ${
                        index === activeSlide ? 'is-active' : ''
                      }`}
                      aria-label={`Show campus photo ${index + 1} of ${slideCount}`}
                      aria-pressed={index === activeSlide}
                      onClick={() => setActiveSlide(index)}
                    />
                  ))}
                </div>
              </div>

              <figcaption className="module__figcaption">
                <div className="module__figcaption-row">
                  <p className="module__figcaption-copy diff-highlight">
                    {heroData.captionText}
                  </p>
                  <button
                    type="button"
                    className="button diff-highlight"
                    aria-expanded={showPlaceholderNotice}
                    onClick={() => setShowPlaceholderNotice((prev) => !prev)}
                  >
                    {heroData.ctaLabel}
                  </button>
                </div>
                {showPlaceholderNotice && (
                  <p
                    className="module__figcaption-notice diff-highlight"
                    role="status"
                  >
                    {heroData.placeholderNotice}
                  </p>
                )}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </header>
  )
}
