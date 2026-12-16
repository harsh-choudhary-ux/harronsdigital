import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import './FAQ.css'

const faqs = [
  {
    q: 'Can I hire you directly as a designer or work with Harrons Digital as an agency?',
    a: 'You can do both. Whether you need me as a dedicated senior UI/UX & CRO designer embedded in your product team or want Harrons Digital to own an end-to-end SaaS, mobile app, or Shopify CRO sprint, you collaborate directly with me from discovery to final handoff.',
  },
  {
    q: 'What types of projects do you and Harrons Digital specialize in?',
    a: 'We specialize in B2B SaaS dashboards, Figma design systems, mobile apps, and high-converting Shopify & DTC e-commerce stores. Every layout and flow is backed by UX audits, Hotjar heatmaps, funnel analysis, and A/B testing rather than guesswork.',
  },
  {
    q: 'How fast can we launch a website, CRO sprint, or product redesign?',
    a: 'Most high-conversion landing page and CRO sprints ship in 5 to 7 business days. Comprehensive multi-page websites, mobile app flows, and full Figma design systems typically take 2 to 3 weeks depending on scope.',
  },
  {
    q: 'How do you hand off designs to our engineering team?',
    a: 'Every project is delivered in clean, developer-ready Figma files with tokenized variables, interactive prototypes, edge-case states, and clear specs so engineers can ship smoothly in React, TypeScript, WordPress, or Shopify.',
  },
  {
    q: 'How do we communicate and review progress during a build?',
    a: 'We collaborate via Slack, Notion, or Microsoft Teams paired with Loom video walkthroughs and focused weekly check-ins. You get transparent, real-time progress in Figma without endless agency meetings.',
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <div className="faq-wrapper">
      <section className="faq-section" id="faq">
        <ScrollReveal>
          <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <div className="section-eyebrow">
                <span>●</span> Clear Answers
              </div>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>
          </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={index} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button className="faq-question-btn" onClick={() => toggle(index)}>
                  <span>{faq.q}</span>
                  <span className="faq-toggle-icon">+</span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="faq-answer">{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </ScrollReveal>
    </section>
  </div>
)
}

export default FAQ
