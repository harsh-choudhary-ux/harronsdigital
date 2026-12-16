import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const TransitionContext = createContext({ navigateWithTransition: () => {} })

export const usePageTransition = () => useContext(TransitionContext)

export const TransitionProvider = ({ children }) => {
  const navigate = useNavigate()
  const [phase, setPhase] = useState('idle') // 'idle' | 'entering' | 'exiting'
  const timerRef = useRef(null)

  const navigateWithTransition = useCallback(
    (to) => {
      if (phase !== 'idle') return
      if (timerRef.current) clearTimeout(timerRef.current)

      setPhase('entering')

      // Wait for the off-white sheet to slide from bottom to top
      timerRef.current = setTimeout(() => {
        navigate(to)
        if (window.lenis) {
          window.lenis.scrollTo(0, { immediate: true })
        }
        window.scrollTo(0, 0)

        // Brief settle then fade/slide away to reveal the new page
        timerRef.current = setTimeout(() => {
          setPhase('exiting')
          timerRef.current = setTimeout(() => {
            setPhase('idle')
          }, 420)
        }, 120)
      }, 560)
    },
    [navigate, phase]
  )

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}
      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            key="case-study-curtain"
            initial={{ y: '100%' }}
            animate={phase === 'entering' ? { y: '0%' } : { y: '-100%' }}
            exit={{ opacity: 0 }}
            transition={{
              duration: phase === 'entering' ? 0.55 : 0.42,
              ease: [0.77, 0, 0.175, 1],
            }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99999,
              background: '#F1F1F1',
              pointerEvents: 'all',
            }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  )
}
