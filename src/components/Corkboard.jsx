import { useState } from 'react'
import ScrollReveal from './ScrollReveal'
import ImageWithSkeleton from './ImageWithSkeleton'
import './Corkboard.css'

const Corkboard = () => {
  const [hasScrolled, setHasScrolled] = useState(false)

  return (
    <section className="corkboard-section" id="corkboard">
      <div className="corkboard-container">
        {/* Header with Subtitle and Giant Heading */}
        <ScrollReveal>
          <div className="corkboard-header">
            <p className="corkboard-subtitle">(Conspiracy-board)</p>
            <div className="corkboard-title-wrap">
              <h2 className="corkboard-display-title">Corkboard</h2>
            </div>
          </div>
        </ScrollReveal>

        {/* The Dark Corkboard Graphic Card */}
        <ScrollReveal delay={0.1} direction="none">
          <div className="corkboard-card">
            <div
              className="corkboard-card-inner"
              onScroll={() => {
                if (!hasScrolled) setHasScrolled(true)
              }}
            >
              <ImageWithSkeleton
                src="/images/corkboard.webp"
                alt="Conspiracy Board - UX detective investigation with pinned newspapers and connected threads"
                className="corkboard-img"
                wrapperStyle={{ width: 'auto', height: 'auto', maxWidth: '100%' }}
                loading="eager"
                decoding="async"
                width="2400"
                height="1530"
              />
            </div>
            <div className={`corkboard-scroll-hint ${hasScrolled ? 'is-hidden' : ''}`} aria-hidden="true">
              ← Scroll horizontally →
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default Corkboard
