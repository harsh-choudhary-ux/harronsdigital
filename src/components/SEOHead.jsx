import { useEffect } from 'react'

const SITE_ORIGIN = 'https://www.harronsdigital.com'
const DEFAULT_IMAGE = `${SITE_ORIGIN}/images/hero-showcase.webp`

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const SEOHead = ({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  schema = null,
}) => {
  useEffect(() => {
    const canonicalUrl = `${SITE_ORIGIN}${path === '/' ? '/' : path}`
    document.title = title

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    upsertLink('canonical', canonicalUrl)

    // Open Graph
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', 'Harrons Digital')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', image)

    // Twitter Card
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)

    // JSON-LD Structured Data
    const existingScript = document.head.querySelector('script[data-seo-schema="true"]')
    if (schema) {
      const script = existingScript || document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo-schema', 'true')
      script.textContent = JSON.stringify(schema)
      if (!existingScript) {
        document.head.appendChild(script)
      }
    } else if (existingScript) {
      existingScript.remove()
    }
  }, [title, description, path, image, type, noindex, schema])

  return null
}

export default SEOHead
