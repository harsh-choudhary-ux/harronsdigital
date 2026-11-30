import { useLocation } from 'react-router-dom'
import ScrollReveal from './ScrollReveal'
import GradientASCII from './GradientASCII'
import { LINKEDIN_URL, INSTAGRAM_URL, GMAIL_MAILTO } from '../constants/contact'
import './ContactFooter.css'

const ContactFooter = () => {
  const { pathname } = useLocation()
  const isCaseStudy = pathname === '/design-system'
  const footerBg = isCaseStudy ? '#F1F1F1' : '#353535'

  return (
    <footer
      className={`footer-section${isCaseStudy ? ' footer-light-text' : ''}`}
      id="contact"
      style={{ background: footerBg }}
    >
      <GradientASCII
        className="footer-ascii-bg"
        colors={['#4761de', '#5975fa', '#4a60fe', '#1e3fd8']}
        shape="horizon"
        cellSize={12}
        density={0.8}
        glyphOpacity={0.85}
        gradientOpacity={0.9}
        glow={0}
        depthOfField={0}
        flicker={0.2}
        softness={0.4}
        scale={1}
        flow={0.5}
        speed={1}
        grain={0.08}
        variation={3}
        scrambleRadius={0.1}
        clickEffect="wave"
        mouseInteraction={true}
        intro={true}
        lightMode={false}
      />
      <div className="footer-backdrop-overlay" />

      <div className="footer-container">
        <ScrollReveal>
          <div className="footer-content">
            <h2 className="footer-headline">Let's work together</h2>

            <p className="footer-description">
              I'm always looking for new projects and collaborations. If you have a project in mind, or just want to say hello, please get in touch.
            </p>

            <div className="footer-contact-info">
              <div className="footer-name">Harsh Choudhary</div>
              <a href={GMAIL_MAILTO} className="footer-email">
                Harshchoudhary.ux@gmail.com
              </a>
            </div>

            <div className="footer-actions">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-btn"
                aria-label="Instagram"
              >
                <span className="site-btn-text">Instagram</span>
                <span className="site-btn-icon">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5" stroke="#171717" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-btn"
                aria-label="LinkedIn"
              >
                <span className="site-btn-text">LinkedIn</span>
                <span className="site-btn-icon">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5" stroke="#171717" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>

              <a
                href={GMAIL_MAILTO}
                className="site-btn"
                aria-label="Gmail"
              >
                <span className="site-btn-text">Gmail</span>
                <span className="site-btn-icon">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5" stroke="#171717" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}

export default ContactFooter
