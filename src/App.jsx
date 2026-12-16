import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import UserCursor from './components/UserCursor'
import SmoothScroll from './components/SmoothScroll'
import Preloader from './components/Preloader'
import { TransitionProvider } from './context/TransitionContext'
import Home from './pages/Home'
import DinoGame from './pages/DinoGame'
import DesignSystem from './pages/DesignSystem'

const KNOWN_ROUTES = ['/', '/works', '/services', '/about', '/blog', '/contact', '/dino', '/design-system']

function AppInner() {
  const { pathname } = useLocation()
  const isSpecialPage = !KNOWN_ROUTES.includes(pathname) || pathname === '/dino' || pathname === '/design-system'

  return (
    <SmoothScroll>
      {!isSpecialPage && <Preloader />}
      <UserCursor name="You" color="#FFC700" />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works" element={<Home />} />
        <Route path="/services" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/blog" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="/dino" element={<DinoGame />} />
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
