import HeroSection from '../components/HeroSection'
import MarqueeStrips from '../components/MarqueeStrips'
import DesignPractice from '../components/DesignPractice'
import CROShowcase from '../components/CROShowcase'
import ServicesSection from '../components/ServicesSection'
import Testimonials from '../components/Testimonials'
import HowWeWork from '../components/HowWeWork'
import MeetFounder from '../components/MeetFounder'
import TechStack from '../components/TechStack'
import Corkboard from '../components/Corkboard'
import BlogInsights from '../components/BlogInsights'
import FAQ from '../components/FAQ'
import ContactFooter from '../components/ContactFooter'
import SEOHead from '../components/SEOHead'
import { CarouselProvider } from '../context/CarouselContext'

const HOME_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.harronsdigital.com/#organization',
      name: 'Harrons Digital',
      url: 'https://www.harronsdigital.com/',
      logo: 'https://www.harronsdigital.com/favicon-192.png',
      sameAs: [
        'https://www.linkedin.com/in/harsh-choudhary-ux/',
        'https://www.instagram.com/harsh.notasap',
      ],
      founder: {
        '@type': 'Person',
        name: 'Harsh Choudhary',
        jobTitle: 'UI/UX & CRO Designer',
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.harronsdigital.com/#service',
      name: 'Harrons Digital — UI/UX & CRO Design Studio',
      url: 'https://www.harronsdigital.com/',
      image: 'https://www.harronsdigital.com/images/hero-showcase.webp',
      email: 'harshchoudhary.ux@gmail.com',
      telephone: '+91-77728-58763',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bhopal',
        addressRegion: 'MP',
        addressCountry: 'IN',
      },
      areaServed: 'Worldwide',
      priceRange: '$$',
    },
    {
      '@type': 'Service',
      serviceType: 'UI/UX Design, Design Systems & Shopify CRO',
      provider: { '@id': 'https://www.harronsdigital.com/#organization' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Design & CRO Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SaaS Dashboard & Design Systems' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Shopify CRO & A/B Testing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobile App UI/UX Design' } },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Can I hire you directly as a designer or work with Harrons Digital as an agency?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can do both. Whether you need a dedicated senior UI/UX & CRO designer embedded in your team or want Harrons Digital to own an end-to-end SaaS, mobile app, or Shopify CRO sprint, you collaborate directly from discovery to handoff.',
          },
        },
        {
          '@type': 'Question',
          name: 'What types of projects do you and Harrons Digital specialize in?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'B2B SaaS dashboards, Figma design systems, mobile apps, and high-converting Shopify & DTC e-commerce stores backed by UX audits, Hotjar heatmaps, funnel analysis, and A/B testing.',
          },
        },
        {
          '@type': 'Question',
          name: 'How fast can we launch a website, CRO sprint, or product redesign?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most high-conversion landing page and CRO sprints ship in 5 to 7 business days, while full Figma design systems and multi-page builds take 2 to 3 weeks.',
          },
        },
      ],
    },
    {
      '@type': 'Review',
      itemReviewed: { '@id': 'https://www.harronsdigital.com/#service' },
      author: { '@type': 'Person', name: 'Marcus Vance' },
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
      reviewBody: 'Harron delivered a design so refined and intuitive that our demo conversions spiked by 140%.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.harronsdigital.com/',
        },
      ],
    },
  ],
}

const Home = () => {
  return (
    <CarouselProvider>
      <SEOHead
        title="UI/UX & CRO Designer in Bhopal | Harrons Digital"
        description="Harsh Choudhary (Harrons Digital) designs high-converting SaaS dashboards, design systems & Shopify CRO experiences in Bhopal, MP. View work & book a call."
        path="/"
        schema={HOME_SCHEMA}
      />
      <main>
        <HeroSection />
        <MarqueeStrips />
        <DesignPractice />
        <CROShowcase />
        <ServicesSection />
        <HowWeWork />
        <MeetFounder />
        <TechStack />
        <Testimonials />
        <Corkboard />
        <BlogInsights />
        <FAQ />
        <ContactFooter />
      </main>
    </CarouselProvider>
  )
}

export default Home
