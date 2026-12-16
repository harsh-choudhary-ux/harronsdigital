export const ALL_SITE_IMAGES = [
  '/images/cloud-transition.webp',
  '/images/hero-pill-2.webp',
  '/images/hero-pill-2.webp',
  '/images/hero-pill-3.webp',
  '/images/Frame 1410104002.png',
  '/images/Frame 1321314835.png',
  '/images/kanzen-skincare.webp',
  '/images/Image ( before ).png',
  '/images/Image ( after ).png',
  '/images/corkboard.webp',
  '/images/founder.webp',
  '/images/testimonials-stats-bg.webp',
  '/images/testimonials-laptop-bg.webp',
  '/images/Mockup-1.png',
  '/images/Mockup-2.png',
  '/images/Mockup-3.png',
  '/images/Mockup-4.png',
  '/images/Mockup-5.png',
  '/images/Mockup-6.png',
  '/images/Mockup 12.png',
  '/images/Dashboard.png',
  '/images/Frame 2085662886 (1).png',
  '/images/v1.png',
  '/images/v2.png',
  '/images/hrms-features/Frame 2087325981.png',
  '/images/hrms-features/Frame 2087325982.png',
  '/images/hrms-features/Frame 2087325983.png',
  '/images/hrms-features/Frame 2087325984.png',
  '/images/showcase/Frame 1410103995.webp',
  '/images/showcase/Frame 1410104000.webp',
  '/images/showcase/Frame 1410104002.webp',
  '/images/showcase/Frame 1410104005.webp',
  '/images/showcase/Frame 1410104007.webp',
  '/images/showcase/Frame 1410104008.webp',
  '/images/showcase/Frame 1410104009.webp',
  '/images/showcase/Frame 1410104010.webp',
  '/images/showcase/Frame 2087325982.webp',
]

let preloadPromise = null

export function preloadSiteImages(timeoutMs = 4500) {
  if (typeof window === 'undefined') return Promise.resolve()
  if (preloadPromise) return preloadPromise

  const imagePromises = ALL_SITE_IMAGES.map(
    (src) =>
      new Promise((resolve) => {
        const img = new window.Image()
        img.decoding = 'async'
        const done = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => { }).finally(resolve)
          } else {
            resolve()
          }
        }
        img.onload = done
        img.onerror = resolve
        img.src = encodeURI(src)
        if (img.complete) done()
      })
  )

  const allDone = Promise.all(imagePromises)
  const timeout = new Promise((resolve) => setTimeout(resolve, timeoutMs))
  preloadPromise = Promise.race([allDone, timeout])
  return preloadPromise
}
