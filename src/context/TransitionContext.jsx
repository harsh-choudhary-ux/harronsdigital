import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const TransitionContext = createContext({ navigateWithTransition: () => {} })

export const usePageTransition = () => useContext(TransitionContext)

export const TransitionProvider = ({ children }) => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [phase, setPhase] = useState('idle') // 'idle' | 'entering' | 'exiting'
  const timerRef = useRef(null)
  const prevPathnameRef = useRef(pathname)
  const isProgrammaticRef = useRef(false)

  const runRevealSequence = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setPhase('entering')
    timerRef.current = setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate: true })
      }
      window.scrollTo(0, 0)
      setPhase('exiting')
      timerRef.current = setTimeout(() => {
        setPhase('idle')
        isProgrammaticRef.current = false
      }, 420)
    }, 560)
  }, [])

  // Handle browser Back / Forward button between Design System and Home
  useEffect(() => {
    const prev = prevPathnameRef.current
    if (prev !== pathname) {
      prevPathnameRef.current = pathname
      if (!isProgrammaticRef.current && (prev === '/design-system' || pathname === '/design-system')) {
        runRevealSequence()
      }
    }
  }, [pathname, runRevealSequence])

  const navigateWithTransition = useCallback(
    (to) => {
      if (phase !== 'idle') return
      if (timerRef.current) clearTimeout(timerRef.current)

      isProgrammaticRef.current = true
      setPhase('entering')

      // Wait for the off-white sheet to slide from bottom to top
      timerRef.current = setTimeout(() => {
        navigate(to)
        if (window.lenis) {
          window.lenis.scrollTo(0, { immediate: true })
        }
        window.scrollTo(0, 0)

        // Brief settle then slide away to reveal the new page
        timerRef.current = setTimeout(() => {
          setPhase('exiting')
          timerRef.current = setTimeout(() => {
            setPhase('idle')
            isProgrammaticRef.current = false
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
