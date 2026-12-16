import { useRef, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import UserCursor from './components/UserCursor'
import SmoothScroll from './components/SmoothScroll'
import Preloader from './components/Preloader'
import { TransitionProvider } from './context/TransitionContext'
import Home from './pages/Home'
import DinoGame from './pages/DinoGame'
import DesignSystem from './pages/DesignSystem'

const KNOWN_ROUTES = ['/', '/works', '/services', '/about', '/blog', '/contact', '/404', '/design-system']

function AppInner() {
  const { pathname } = useLocation()
  const prevPathnameRef = useRef(pathname)
  const isPrevSpecialPage =
    !KNOWN_ROUTES.includes(prevPathnameRef.current) ||
    prevPathnameRef.current === '/404' ||
    prevPathnameRef.current === '/design-system'
  const cameFromSpecialPage = isPrevSpecialPage && pathname !== prevPathnameRef.current
  const skipPreloaderRef = useRef(false)

  if (cameFromSpecialPage) {
    skipPreloaderRef.current = true
  }

  useEffect(() => {
    prevPathnameRef.current = pathname
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: 'pageview',
        page_path: pathname + window.location.search,
        page_location: window.location.href,
      })
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'page_view', {
          page_path: pathname + window.location.search,
          page_location: window.location.href,
        })
      }
    }
  }, [pathname])

  const isSpecialPage = !KNOWN_ROUTES.includes(pathname) || pathname === '/404' || pathname === '/design-system'

  return (
    <SmoothScroll>
      {!isSpecialPage && !skipPreloaderRef.current && <Preloader />}
      <UserCursor name="You" color="#FFC700" />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works" element={<Home />} />
        <Route path="/services" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/blog" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="/404" element={<DinoGame is404 />} />
        <Route path="/dino" element={<Navigate to="/404" replace />} />
        <Route path="/design-system" element={<DesignSystem />} />
        <Route path="*" element={<DinoGame is404 />} />
      </Routes>
    </SmoothScroll>
  )
}

function App() {
  return (
    <Router>
      <TransitionProvider>
        <AppInner />
      </TransitionProvider>
    </Router>
  )
}

export default App
