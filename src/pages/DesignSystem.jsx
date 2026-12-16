import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ImageWithSkeleton from '../components/ImageWithSkeleton'
import SEOHead from '../components/SEOHead'
import { usePageTransition } from '../context/TransitionContext'
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Check,
  Search,
  Users,
  DollarSign,
  Clock,
  Briefcase,
  Cake,
  Landmark,
  BarChart3,
  UserCheck,
  Layers,
  Maximize2,
  X
} from 'lucide-react'
import ContactFooter from '../components/ContactFooter'
import './DesignSystem.css'

const DesignSystem = () => {
  const { navigateWithTransition } = usePageTransition()
  // ── Audit Problem selector ──
  const [activeAudit, setActiveAudit] = useState(0)

  // ── Foundations Tabs ──
  const [activeTab, setActiveTab] = useState('colour')

  // ── Severity interactive component ──
  const [selectedSeverity, setSelectedSeverity] = useState('critical')

  // ── Before / After toggle ──
  const [comparisonMode, setComparisonMode] = useState('after')
  const [selectedDeptRow, setSelectedDeptRow] = useState(null)

  // ── Playground & Attendance Filter state ──
  const [searchQuery, setSearchQuery] = useState('')
  const [playgroundSeverity, setPlaygroundSeverity] = useState('any')
  const [attendanceFilter, setAttendanceFilter] = useState('all')
  const [copiedColor, setCopiedColor] = useState(null)

  // ── Full-Screen Lightbox state (supports Dashboard, Landing pages, and Deep Dive images) ──
  const [lightboxImage, setLightboxImage] = useState(null)
  const [hasFeatureScrolled, setHasFeatureScrolled] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null)
    }
    if (lightboxImage) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightboxImage])

  const copyHex = (hex) => {
    navigator.clipboard?.writeText(hex)
    setCopiedColor(hex)
    setTimeout(() => setCopiedColor(null), 1800)
  }

  // Audit problems & solutions data (unified with landing showcase strengths)
  const auditProblems = [
    {
      id: '01',
      tabLabel: 'Attendance',
      title: 'Reliable, geofenced punch-in/out without manual follow-ups',
      desc: 'The previous paid app lacked geolocation, custom schedules, and daily clarity, forcing HR to chase missed logs in spreadsheets. Our in-house HRMS tracks clock-ins, breaks, and hours in one clean view with 150–200m geofencing, photo verification, and a 15-minute early punch window.',
      previewText: '150–200m geofence + photo verification + real-time clock-in/out reliability.',
      image: '/images/hrms-features/Frame 2087325982.png',
      blurColor: 'rgba(176, 114, 57, 0.5)'
    },
    {
      id: '02',
      tabLabel: 'Payroll API',
      title: 'Unified payroll control without the 2% third-party platform fee',
      desc: 'The purchased app could not automate salary runs unless upgraded to a premium tier with a 2% platform fee. Collaborating directly with banking officials, we integrated a native Banking API so attendance, approvals, and salary payouts run from one place with zero delay.',
      previewText: 'Direct Banking API integration → smooth, zero-delay payouts at 0% platform fee.',
      image: '/images/hrms-features/Frame 2087325984.png',
      blurColor: 'rgba(105, 102, 217, 0.5)'
    },
    {
      id: '03',
      tabLabel: 'Status Rules',
      title: 'Real-time employee status with fair productive-hour logic',
      desc: 'Instead of rigid punch penalties, the system tracks live employee status (Fulltime, Contract, Probation, WFH) and productive hours. Completing 9 productive hours marks late arrivals Present; under 50% of office time marks Absent; over 50% marks Half Day.',
      previewText: 'Automated 9hr productive-hour rule, Half-Day threshold, and live workforce status.',
      image: '/images/hrms-features/Frame 2087325981.png',
      blurColor: 'rgba(8, 167, 78, 0.5)'
    },
    {
      id: '04',
      tabLabel: 'Team Clarity',
      title: 'Clear department strength, leave balances & punch approvals',
      desc: 'Managers can see employee counts by department, spot overloaded teams, and resolve missed punches in seconds. Pending regularization requests, Leaves Left vs. Used, and Present/Absent/Half-Day/Pending stats all live inside each employee profile.',
      previewText: 'Department headcount clarity + one-click manager punch approvals & leave tracking.',
      image: '/images/hrms-features/Frame 2087325983.png',
      blurColor: 'rgba(135, 6, 210, 0.5)'
    }
  ]

  // Severity data definitions (HRMS context)
  const severityConfigs = {
    critical: {
      label: 'Absent / Blocked',
      token: 'severity.critical',
      colorName: 'error',
      bgClass: '#FEF2F2',
      borderClass: '#FECACA',
      textClass: '#991B1B',
      badgeBg: '#FEE2E2',
      badgeText: '#B91C1C',
      icon: AlertOctagon,
      weight: '500',
      title: 'Missing punch-out log blocking automated salary run',
      account: 'Engineering Dept · Payroll Sync Alert'
    },
    warning: {
      label: 'Late Arrival',
      token: 'severity.warning',
      colorName: 'warning',
      bgClass: '#FFFBEB',
      borderClass: '#FDE68A',
      textClass: '#92400E',
      badgeBg: '#FEF3C7',
      badgeText: '#B45309',
      icon: AlertTriangle,
      weight: '500',
      title: 'Punch-in recorded 22 mins after shift start threshold',
      account: 'Product Design · Today 09:52 AM'
    },
    healthy: {
      label: 'On Time / Synced',
      token: 'severity.healthy',
      colorName: 'success',
      bgClass: '#F0FDF4',
      borderClass: '#BBF7D0',
      textClass: '#166534',
      badgeBg: '#DCFCE7',
      badgeText: '#15803D',
      icon: CheckCircle2,
      weight: '400',
      title: '8h 30m served · Productive hours verified for Banking API',
      account: 'Frontend Squad · Automated Payroll Ready'
    }
  }

  const curSeverity = severityConfigs[selectedSeverity]
  const CurSeverityIcon = curSeverity.icon

  // Color Ramps
  // Color tokens (Brand Blue & Neutral Ramps)
  const brandColors = [
    { step: '50', hex: '#E0F2FE', dark: true },
    { step: '100', hex: '#BAE6FD', dark: true },
    { step: '200', hex: '#7DD3FC', dark: true },
    { step: '300', hex: '#38BDF8', dark: true },
    { step: '400', hex: '#0EA5E9', dark: false },
    { step: '500', hex: '#0284C7', dark: false },
    { step: '600', hex: '#0369A1', dark: false },
    { step: '700', hex: '#075985', dark: false },
    { step: '800', hex: '#0C4A6E', dark: false },
    { step: '900', hex: '#082F49', dark: false },
    { step: '950', hex: '#041B2D', dark: false }
  ]

  const neutralColors = [
    { step: '50', hex: '#F9FAFB', dark: true },
    { step: '100', hex: '#F3F4F6', dark: true },
    { step: '200', hex: '#E5E7EB', dark: true },
    { step: '300', hex: '#D1D5DB', dark: true },
    { step: '400', hex: '#9CA3AF', dark: true },
    { step: '500', hex: '#6B7280', dark: false },
    { step: '600', hex: '#4B5563', dark: false },
    { step: '700', hex: '#374151', dark: false },
    { step: '800', hex: '#1F2937', dark: false },
    { step: '900', hex: '#111827', dark: false },
    { step: '950', hex: '#030712', dark: false }
  ]

  // Spacing Tokens
  const spacingTokens = [
    { name: '0', size: '0px', px: 0 },
    { name: 'px', size: '1px', px: 1 },
    { name: '0.5', size: '0.125rem', px: 2 },
    { name: '1', size: '0.25rem', px: 4 },
    { name: '1.5', size: '0.375rem', px: 6 },
    { name: '2', size: '0.5rem', px: 8 },
    { name: '2.5', size: '0.625rem', px: 10 },
    { name: '3', size: '0.75rem', px: 12 },
    { name: '3.5', size: '0.875rem', px: 14 },
    { name: '4', size: '1rem', px: 16 },
    { name: '5', size: '1.25rem', px: 20 },
    { name: '6', size: '1.5rem', px: 24 },
    { name: '7', size: '1.75rem', px: 28 },
    { name: '8', size: '2rem', px: 32 },
    { name: '9', size: '2.25rem', px: 36 },
    { name: '10', size: '2.5rem', px: 40 },
    { name: '11', size: '2.75rem', px: 44 },
    { name: '12', size: '3rem', px: 48 },
    { name: '14', size: '3.5rem', px: 56 },
    { name: '16', size: '4rem', px: 64 },
    { name: '20', size: '5rem', px: 80 },
    { name: '24', size: '6rem', px: 96 },
    { name: '28', size: '7rem', px: 112 },
    { name: '32', size: '8rem', px: 128 },
    { name: '36', size: '9rem', px: 144 },
    { name: '40', size: '10rem', px: 160 }
  ]

  // Crucial HRMS Features
  const hrmsFeatures = [
    {
      num: '01',
      icon: DollarSign,
      title: 'Estimated Costing of Team & Department',
      desc: 'Real-time monthly and project-wise salary and resource cost projections broken down by department and squad.',
      badge: 'Finance & Ops'
    },
    {
      num: '02',
      icon: Users,
      title: 'No. of Employees in Department',
      desc: 'Live headcount distribution across Engineering, Product, Design, QA, and HR with instant capacity visibility.',
      badge: 'Org Structure'
    },
    {
      num: '03',
      icon: BarChart3,
      title: 'Attendance Overall & Overview',
      desc: 'Organization-wide daily attendance rate, present vs. absent ratios, and historical punctuality overview charts.',
      badge: 'Analytics'
    },
    {
      num: '04',
      icon: Briefcase,
      title: 'Projects, No. of Clients & No. of Tasks',
      desc: 'Unified project hub tracking active client accounts, assigned teams, and total open vs. completed tasks.',
      badge: 'Delivery'
    },
    {
      num: '05',
      icon: Clock,
      title: 'Employee List & Clock Attendance',
      desc: 'Granular employee listing tracking Punch In, Punch Out, Absent, Break, On Time, Late, Hours Served, and Productive Hours.',
      badge: 'Time Tracking'
    },
    {
      num: '06',
      icon: Cake,
      title: 'Birthday (Personalization)',
      desc: 'Personalized dashboard birthday cards and automated team celebration reminders to boost workplace culture.',
      badge: 'Culture'
    },
    {
      num: '07',
      icon: Landmark,
      title: 'Banking API to Automate Salary',
      desc: 'Direct Banking API integration that utilizes verified attendance hours to calculate and automate monthly salary payouts.',
      badge: 'Payroll Automation'
    },
    {
      num: '08',
      icon: UserCheck,
      title: 'Employee View Details & Status Statistics',
      desc: 'Complete employee profile view combining role metadata, attendance logs, leave balance, and employment status statistics.',
      badge: 'Profiles'
    }
  ]

  // Sample Employee Attendance List
  const employeeAttendance = [
    {
      name: 'Aarav Mehta',
      dept: 'Engineering',
      punchIn: '09:02 AM',
      punchOut: '06:15 PM',
      breakTime: '45m',
      status: 'On Time',
      served: '9h 13m',
      productive: '8h 28m'
    },
    {
      name: 'Priya Nair',
      dept: 'Product Design',
      punchIn: '09:38 AM',
      punchOut: '06:30 PM',
      breakTime: '40m',
      status: 'Late',
      served: '8h 52m',
      productive: '8h 12m'
    },
    {
      name: 'Rohan Kulkarni',
      dept: 'Frontend',
      punchIn: '08:55 AM',
      punchOut: '05:50 PM',
      breakTime: '35m',
      status: 'On Time',
      served: '8h 55m',
      productive: '8h 20m'
    },
    {
      name: 'Sneha Kapoor',
      dept: 'QA & Ops',
      punchIn: '-',
      punchOut: '-',
      breakTime: '-',
      status: 'Absent',
      served: '0h 00m',
      productive: '0h 00m'
    }
  ]

  const filteredEmployees = employeeAttendance.filter((emp) => {
    if (attendanceFilter === 'all') return true
    return emp.status.toLowerCase().replace(' ', '-') === attendanceFilter
  })

  return (
    <div className="ds-page">
      <SEOHead
        title="HRMS Design System Case Study | Harrons Digital"
        description="How we built a unified 6-tier Figma design system & Banking API payroll experience for 500+ enterprise users, delivering 3x faster product development."
        path="/design-system"
        image="https://www.harronsdigital.com/images/Dashboard.png"
        type="article"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: 'HRMS Design System Case Study',
              description: 'Unified 6-tier Figma design system and Banking API payroll platform for 500+ enterprise users.',
              image: 'https://www.harronsdigital.com/images/Dashboard.png',
              author: { '@type': 'Person', name: 'Harsh Choudhary' },
              publisher: { '@type': 'Organization', name: 'Harrons Digital' },
              mainEntityOfPage: 'https://www.harronsdigital.com/design-system',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.harronsdigital.com/' },
                { '@type': 'ListItem', position: 2, name: 'HRMS Design System', item: 'https://www.harronsdigital.com/design-system' },
              ],
            },
          ],
        }}
      />
      <div className="ds-container">
        {/* ── Breadcrumb ── */}
        <div className="ds-back-bar">
          <Link
            to="/"
            className="ds-back-link"
            onClick={(e) => {
              e.preventDefault()
              navigateWithTransition('/')
            }}
          >
            <ArrowLeft size={20} strokeWidth={2} /> Back to portfolio
          </Link>
        </div>

        {/* ── Hero ── */}
        <header className="ds-hero">
          <div className="ds-eyebrow-row" style={{ justifyContent: 'space-between' }}>
            <span className="ds-case-index">HRMS DESIGN SYSTEM</span>
            <span className="ds-case-index">SAAS · ENTERPRISE</span>
          </div>

          <h1 className="ds-headline">
            <span>HRMS</span>
            <span>DESIGN</span>
            <span>SYSTEM</span>
          </h1>

          <div className="ds-hero-split">
            <p className="ds-subheadline">
              One unified design system built for an end-to-end HRMS SaaS platform, connecting
              attendance tracking, project operations, and automated payroll.
            </p>

            {/* ── Metadata List (Borderless 2-col table aligned right) ── */}
            <div className="ds-meta-grid">
              <div className="ds-meta-col">
                <span className="ds-meta-label">Year</span>
                <span className="ds-meta-val">2024–2025</span>
              </div>
              <div className="ds-meta-col">
                <span className="ds-meta-label">Role</span>
                <span className="ds-meta-val">Solo Designer</span>
              </div>
              <div className="ds-meta-col">
                <span className="ds-meta-label">Team</span>
                <span className="ds-meta-val">Product, Engineering</span>
              </div>
              <div className="ds-meta-col">
                <span className="ds-meta-label">Industry</span>
                <span className="ds-meta-val">Enterprise SaaS</span>
              </div>
              <div className="ds-meta-col">
                <span className="ds-meta-label">Contribution</span>
                <span className="ds-meta-val">Tokens, Components, Specs &amp; Rules</span>
              </div>
            </div>
          </div>

          {/* ── Key Metrics (Clean editorial list matching reference) ── */}
          <div className="ds-metrics-editorial">
            <h2 className="ds-metrics-heading">One system across HRMS &amp; Payroll</h2>
            <p className="ds-metrics-intro">
              I built the design system behind the HRMS SaaS suite: the tokens, the component
              library, the specs, and the usage rules. Working closely with engineering, I reviewed
              the implementation with them until design and code matched across every screen.
            </p>

            <div className="ds-metrics-grid">
              <div className="ds-metric-card">
                <span className="ds-metric-stat">3X</span>
                <span className="ds-metric-label">
                  faster feature development when shipping new HRMS modules
                </span>
              </div>
              <div className="ds-metric-card">
                <span className="ds-metric-stat">100%</span>
                <span className="ds-metric-label">
                  token parity between Figma variables and engineering code
                </span>
              </div>
              <div className="ds-metric-card">
                <span className="ds-metric-stat">30+</span>
                <span className="ds-metric-label">
                  reusable components &amp; patterns shared across HRMS modules
                </span>
              </div>
              <div className="ds-metric-card">
                <span className="ds-metric-stat">20+</span>
                <span className="ds-metric-label">
                  screens designed from one system without visual compromise
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* ── Dashboard Visual Showcase (Directly after One system section) ── */}
        <section className="ds-dashboard-figure">
          <div className="ds-dashboard-scroll-wrap">
            <button
              type="button"
              className="ds-dashboard-thumb-btn"
              onClick={() =>
                setLightboxImage({
                  src: '/images/Dashboard.png',
                  alt: 'Intellostack HRMS Admin Dashboard',
                  scrollable: true
                })
              }
              aria-label="Open full-screen Admin Dashboard image"
            >
              <ImageWithSkeleton
                src="/images/Dashboard.png"
                alt="Intellostack HRMS Admin Dashboard"
                className="ds-dashboard-thumb-img"
                wrapperStyle={{ height: 'auto' }}
              />
            </button>
            <button
              type="button"
              className="ds-dashboard-thumb-overlay"
              onClick={() =>
                setLightboxImage({
                  src: '/images/Dashboard.png',
                  alt: 'Intellostack HRMS Admin Dashboard',
                  scrollable: true
                })
              }
            >
              <Maximize2 size={15} /> Click to expand
            </button>
          </div>
          <p className="ds-dashboard-caption">
            The resulting HRMS dashboard bringing together Employee Net Pay, Department Headcount,
            Attendance Overview, Projects/Clients/Tasks, Birthdays, and Employee Status Statistics.
            Click the preview to view and scroll the full dashboard.
          </p>
        </section>

        {/* ── SECTION 1: Problem & Solution Overview ── */}
        <section className="ds-section">
          <div className="ds-section-header">
            <span className="section-eyebrow">Problem &amp; Solution</span>
            <h2 className="ds-section-title">From a limited paid app to an automated, geofenced HRMS</h2>
            <p className="ds-section-body">
              For over a year, the company relied on a paid third-party punch-in/out app that lacked
              geolocation, custom schedules, and automated salary payouts (requiring a premium plan
              with a 2% platform fee). Working with banking officials, we integrated a direct Banking
              API and built a complete HRMS with 150–200m geofencing, selfie verification, 9-hour
              productive-hour logic, half-day/absent rules, and manager punch-request approvals.
            </p>
          </div>

          <div className="ds-problem-solution-grid">
            <div className="ds-ps-card ps-problem">
              <span className="ds-ps-badge problem-badge">The Problem</span>
              <h3>Why the purchased app failed</h3>
              <ul>
                <li>No geolocation / geofencing or photo verification on punch-in/out.</li>
                <li>No automated salary disbursement, premium tier charged a <strong>2% platform fee</strong>.</li>
                <li>No custom office schedules, half-day thresholds, or manager regularization requests.</li>
                <li>Disconnected leave balances, attendance stats, and employee details.</li>
              </ul>
            </div>

            <div className="ds-ps-card ps-solution">
              <span className="ds-ps-badge solution-badge">The Solution</span>
              <h3>What we engineered &amp; designed</h3>
              <ul>
                <li><strong>150–200m Geofencing + Photo Capture:</strong> Location-verified punch-in/out allowed up to 15 mins before shift start.</li>
                <li><strong>Direct Banking API:</strong> Built with banking officials for smooth, zero-delay salary automation without the 2% fee.</li>
                <li><strong>Smart Attendance Rules:</strong> 9 productive hrs = Present (even if late); &lt;50% time = Absent; &gt;50% = Half Day.</li>
                <li><strong>Regularization &amp; Leave Tracking:</strong> Manager approval for missed punches, leaves left/used, and full employee details.</li>
              </ul>
            </div>
          </div>

          <div className="ds-visual-card-1416 ds-visual-card-1416--feature-grid" style={{ marginBottom: '12px' }}>
            <div
              className="ds-visual-slot-1416 ds-visual-slot-1416--feature-grid has-image"
              onScroll={() => {
                if (!hasFeatureScrolled) setHasFeatureScrolled(true)
              }}
              onClick={() =>
                setLightboxImage({
                  src: '/images/Frame 2085662886 (1).png',
                  alt: 'HRMS SaaS Dashboard Visual',
                  scrollable: false
                })
              }
              style={{ cursor: 'zoom-in' }}
            >
              <ImageWithSkeleton
                src="/images/Frame 2085662886 (1).png"
                alt="HRMS SaaS Dashboard Visual"
                className="ds-visual-1416-img"
                wrapperStyle={{ width: 'auto', height: 'auto' }}
              />
            </div>
            <div className={`ds-scroll-hint ${hasFeatureScrolled ? 'is-hidden' : ''}`} aria-hidden="true">
              ← Scroll horizontally →
            </div>
          </div>
          <p className="ds-dashboard-caption" style={{ marginTop: 0, marginBottom: '28px' }}>
            Every feature card and interface detail above was crafted from scratch in Figma.
          </p>

          <div className="ds-audit-card">
            <div className="ds-audit-toolbar">
              {auditProblems.map((item, idx) => (
                <button
                  key={item.id}
                  className={`ds-audit-pill ${activeAudit === idx ? 'active' : ''}`}
                  onClick={() => setActiveAudit(idx)}
                >
                  {item.id} · {item.tabLabel}
                </button>
              ))}
            </div>

            <div className="ds-audit-content">
              <div>
                <div className="ds-audit-info-num">DEEP DIVE {auditProblems[activeAudit].id}</div>
                <h3 className="ds-audit-info-title">{auditProblems[activeAudit].title}</h3>
                <p className="ds-audit-info-text">{auditProblems[activeAudit].desc}</p>
              </div>

              <div className="ds-audit-preview-box">
                <ImageWithSkeleton
                  key={auditProblems[activeAudit].image}
                  src={auditProblems[activeAudit].image}
                  alt={auditProblems[activeAudit].title}
                  className="ds-audit-preview-img"
                  wrapperStyle={{ height: 'auto' }}
                  style={{ cursor: 'zoom-in' }}
                  onClick={() =>
                    setLightboxImage({
                      src: auditProblems[activeAudit].image,
                      alt: auditProblems[activeAudit].title,
                      scrollable: false
                    })
                  }
                />
                <button
                  type="button"
                  className="ds-audit-expand-btn"
                  style={{
                    background: `linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), ${auditProblems[activeAudit].blurColor}`
                  }}
                  onClick={() =>
                    setLightboxImage({
                      src: auditProblems[activeAudit].image,
                      alt: auditProblems[activeAudit].title,
                      scrollable: false
                    })
                  }
                  aria-label="Expand image to full screen"
                >
                  <Maximize2 size={16} />
                </button>
                <div
                  className="ds-audit-bottom-blur"
                  style={{
                    background: `linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), ${auditProblems[activeAudit].blurColor}`
                  }}
                >
                  <p>{auditProblems[activeAudit].previewText}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-screen Lightbox */}
        {lightboxImage && (
          <div
            className="ds-lightbox-backdrop"
            onClick={() => setLightboxImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Full screen image preview"
            data-lenis-prevent
          >
            <button
              type="button"
              className="ds-lightbox-close"
              onClick={() => setLightboxImage(null)}
              aria-label="Close full screen view"
            >
              <X size={20} />
            </button>
            <div
              className={`ds-lightbox-content ${lightboxImage.scrollable ? 'is-scrollable' : 'is-fit'}`}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
            >
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="ds-lightbox-img"
              />
            </div>
          </div>
        )}

        {/* ── SECTION 2: Figma-Based Design System & Architecture ── */}
        <section className="ds-section">
          <div className="ds-section-header ds-section-header-centered">
            <span className="section-eyebrow">Architecture &amp; Figma System</span>
            <h2 className="ds-section-title">Built closely with engineering, straight from Figma</h2>
            <p className="ds-section-body">
              Working closely with engineering, patterns and components were structured across 6
              tiers so every HRMS dashboard screen inherited the exact same tokens and rules.
            </p>
          </div>

          <div className="ds-tiers-list">
            <div className="ds-tier-item">
              <span className="ds-tier-num">01</span>
              <span className="ds-tier-name">Foundations</span>
              <span className="ds-tier-desc">
                Typography scale, colour ramps, 4px/rem spacing scale, radii, and elevation.
              </span>
            </div>
            <div className="ds-tier-item">
              <span className="ds-tier-num">02</span>
              <span className="ds-tier-name">Semantic tokens</span>
              <span className="ds-tier-desc">
                Roles rather than raw values: <code className="ds-code-snippet">btn-primary-bg</code>,{' '}
                <code className="ds-code-snippet">status-ontime</code>,{' '}
                <code className="ds-code-snippet">status-late</code>, and{' '}
                <code className="ds-code-snippet">status-absent</code>.
              </span>
            </div>
            <div className="ds-tier-item">
              <span className="ds-tier-num">03</span>
              <span className="ds-tier-name">Primitives</span>
              <span className="ds-tier-desc">
                Primary &amp; secondary buttons (xl–xs), inputs, selects, checkboxes, and status pills.
              </span>
            </div>
            <div className="ds-tier-item">
              <span className="ds-tier-num">04</span>
              <span className="ds-tier-name">Components</span>
              <span className="ds-tier-desc">
                Department cost cards, attendance clock rows, birthday widgets, and payroll triggers.
              </span>
            </div>
            <div className="ds-tier-item">
              <span className="ds-tier-num">05</span>
              <span className="ds-tier-name">Patterns</span>
              <span className="ds-tier-desc">
                Employee detail drawers, Banking API payout confirmation flows, and filter toolbars.
              </span>
            </div>
            <div className="ds-tier-item">
              <span className="ds-tier-num">06</span>
              <span className="ds-tier-name">Product</span>
              <span className="ds-tier-desc">
                20+ HRMS SaaS screens + V1 Modern Gradient &amp; V2 Abstract landing pages.
              </span>
            </div>

            {/* Token Cascade Flow (Integrated at bottom of card) */}
            <div className="ds-flow-card">
              <div className="ds-flow-step">
                <span className="ds-flow-step-label">Raw value</span>
                <div className="ds-flow-box">
                  <span className="ds-color-swatch-mini" style={{ background: '#FF5722', borderColor: '#E64A19' }} />
                  <span>#FF5722</span>
                </div>
              </div>
              <div className="ds-flow-step">
                <span className="ds-flow-step-label">→ Semantic role</span>
                <div className="ds-flow-box">
                  <span>btn-primary-bg</span>
                </div>
              </div>
              <div className="ds-flow-step">
                <span className="ds-flow-step-label">→ Primitive</span>
                <div className="ds-flow-box">
                  <span>Primary Button</span>
                </div>
              </div>
              <div className="ds-flow-step">
                <span className="ds-flow-step-label">→ Product</span>
                <div className="ds-flow-box">
                  <span>Automate Salary Run via Banking API</span>
                </div>
              </div>
            </div>
          </div>
          <p className="ds-tiers-caption">A value changes once and reaches every screen.</p>
        </section>

        {/* ── SECTION 3: Interactive Foundations Explorer ── */}
        <section className="ds-section">
          <div className="ds-section-header">
            <span className="section-eyebrow">Design Tokens</span>
            <h2 className="ds-section-title">Foundations every component inherits</h2>
            <p className="ds-section-body">
              Components never pick a raw value. Colour, typography, spacing, radius, elevation,
              and buttons are tokenized so updating one token updates all HRMS screens.
            </p>
          </div>

          <div className="ds-tabs-wrapper">
            <nav className="ds-tabs-nav" aria-label="Token tabs">
              {[
                { id: 'colour', label: 'Colour' },
                { id: 'type', label: 'Type' },
                { id: 'spacing', label: 'Spacing' },
                { id: 'radius', label: 'Radius' },
                { id: 'effects', label: 'Effects' },
                { id: 'buttons', label: 'Buttons' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  className={`ds-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="ds-tab-panel">
              {/* Tab 1: Colour */}
              {activeTab === 'colour' && (
                <div>
                  <div className="ds-ramp-group">
                    <div className="ds-ramp-label">Brand Palette (Primary Action)</div>
                    <div className="ds-swatches-grid">
                      {brandColors.map((c) => (
                        <div
                          key={c.step}
                          className="ds-swatch"
                          style={{ background: c.hex, color: c.dark ? '#171717' : '#FFFFFF' }}
                          onClick={() => copyHex(c.hex)}
                          title={`Click to copy ${c.hex}`}
                        >
                          <span>{c.step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="ds-ramp-group">
                    <div className="ds-ramp-label">Neutral Palette</div>
                    <div className="ds-swatches-grid">
                      {neutralColors.map((c) => (
                        <div
                          key={c.step}
                          className="ds-swatch"
                          style={{ background: c.hex, color: c.dark ? '#171717' : '#FFFFFF' }}
                          onClick={() => copyHex(c.hex)}
                          title={`Click to copy ${c.hex}`}
                        >
                          <span>{c.step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {copiedColor && (
                    <div style={{ fontSize: 'var(--ds-fs-sm)', color: '#10B981', marginTop: '8px' }}>
                      Copied {copiedColor} to clipboard!
                    </div>
                  )}

                  <div className="ds-ramp-label" style={{ marginTop: '28px' }}>
                    HRMS Attendance &amp; Payroll Semantic Roles
                  </div>
                  <div className="ds-severity-preview-grid">
                    <div className="ds-severity-card critical">
                      <strong>Absent / Blocked</strong>
                      <span style={{ fontSize: 'var(--ds-fs-xs)' }}>fg-error · bg-error-primary</span>
                    </div>
                    <div className="ds-severity-card warning">
                      <strong>Late / Break Exceeded</strong>
                      <span style={{ fontSize: 'var(--ds-fs-xs)' }}>fg-warning · bg-warning-primary</span>
                    </div>
                    <div className="ds-severity-card healthy">
                      <strong>On Time / Payroll Synced</strong>
                      <span style={{ fontSize: 'var(--ds-fs-xs)' }}>fg-success · bg-success-primary</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Typography */}
              {activeTab === 'type' && (
                <div className="ds-archivo-spec">
                  <div className="ds-spec-header-bar">
                    <div>
                      <span className="ds-spec-kicker">Components</span>
                      <h3 className="ds-spec-heading">Typography</h3>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className="ds-spec-kicker">Font Family</span>
                      <div className="ds-spec-font-name">Clash Grotesk</div>
                    </div>
                  </div>

                  <div className="ds-typo-columns">
                    <div className="ds-typo-col">
                      <div className="ds-typo-col-title">Display</div>
                      <div style={{ fontSize: '30px', fontWeight: 700, lineHeight: 1.2 }}>Display 1</div>
                      <div style={{ fontSize: '26px', fontWeight: 700, lineHeight: 1.25 }}>Display 2</div>
                      <div style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1.3 }}>Display 3</div>
                      <div style={{ fontSize: '19px', fontWeight: 700, lineHeight: 1.35 }}>Display 4</div>
                      <div style={{ fontSize: '16px', fontWeight: 700, lineHeight: 1.4 }}>Display 5</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, lineHeight: 1.4 }}>Display 6</div>
                    </div>

                    <div className="ds-typo-col">
                      <div className="ds-typo-col-title">Heading</div>
                      <div style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1.3 }}>Heading 1</div>
                      <div style={{ fontSize: '19px', fontWeight: 700, lineHeight: 1.35 }}>Heading 2</div>
                      <div style={{ fontSize: '16px', fontWeight: 700, lineHeight: 1.4 }}>Heading 3</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, lineHeight: 1.45 }}>Heading 4</div>
                      <div style={{ fontSize: '13px', fontWeight: 700, lineHeight: 1.45 }}>Heading 5</div>
                      <div style={{ fontSize: '12px', fontWeight: 700, lineHeight: 1.45 }}>Heading 6</div>
                    </div>

                    <div className="ds-typo-col">
                      <div className="ds-typo-col-title">Body Extra small</div>
                      <div style={{ fontSize: '11px', fontWeight: 400 }}>Body XS Regular</div>
                      <div style={{ fontSize: '11px', fontWeight: 500 }}>Body XS Medium</div>
                      <div style={{ fontSize: '11px', fontWeight: 600 }}>Body XS Semibold</div>
                      <div style={{ fontSize: '11px', fontWeight: 700 }}>Body XS Bold</div>
                    </div>

                    <div className="ds-typo-col">
                      <div className="ds-typo-col-title">Body Small</div>
                      <div style={{ fontSize: '12px', fontWeight: 400 }}>Body sm Regular</div>
                      <div style={{ fontSize: '12px', fontWeight: 500 }}>Body sm Medium</div>
                      <div style={{ fontSize: '12px', fontWeight: 600 }}>Body sm Semibold</div>
                      <div style={{ fontSize: '12px', fontWeight: 700 }}>Body sm Bold</div>
                    </div>

                    <div className="ds-typo-col">
                      <div className="ds-typo-col-title">Body Medium</div>
                      <div style={{ fontSize: '13px', fontWeight: 400 }}>Body md Regular</div>
                      <div style={{ fontSize: '13px', fontWeight: 500 }}>Body md Medium</div>
                      <div style={{ fontSize: '13px', fontWeight: 600 }}>Body md Semibold</div>
                      <div style={{ fontSize: '13px', fontWeight: 700 }}>Body md Bold</div>
                    </div>

                    <div className="ds-typo-col">
                      <div className="ds-typo-col-title">Body Large</div>
                      <div style={{ fontSize: '14px', fontWeight: 400 }}>Body lg Regular</div>
                      <div style={{ fontSize: '14px', fontWeight: 500 }}>Body lg Medium</div>
                      <div style={{ fontSize: '14px', fontWeight: 600 }}>Body lg Semibold</div>
                      <div style={{ fontSize: '14px', fontWeight: 700 }}>Body lg Bold</div>
                    </div>

                    <div className="ds-typo-col">
                      <div className="ds-typo-col-title">Body Extra large</div>
                      <div style={{ fontSize: '16px', fontWeight: 400 }}>Body xl Regular</div>
                      <div style={{ fontSize: '16px', fontWeight: 500 }}>Body xl Medium</div>
                      <div style={{ fontSize: '16px', fontWeight: 600 }}>Body xl Semibold</div>
                      <div style={{ fontSize: '16px', fontWeight: 700 }}>Body xl Bold</div>
                    </div>
                  </div>

                  <div className="ds-typo-examples">
                    <div className="ds-typo-example-block">
                      <h4>Examples</h4>
                      <p>
                        Use our powerful mobile-first flexbox grid to build layouts of all shapes and
                        sizes thanks to a twelve column system, five default responsive tiers, Sass
                        variables and mixins, and dozens of predefined classes.
                      </p>
                    </div>
                    <div className="ds-typo-example-block">
                      <h4>Examples</h4>
                      <p style={{ fontSize: 'var(--ds-fs-sm)' }}>
                        Use our powerful mobile-first flexbox grid to build layouts of all shapes and
                        sizes thanks to a twelve column system, five default responsive tiers, Sass
                        variables and mixins, and dozens of predefined classes.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Spacing */}
              {activeTab === 'spacing' && (
                <div>
                  <div className="ds-spec-header-bar" style={{ marginBottom: '20px' }}>
                    <div>
                      <span className="ds-spec-kicker">Components</span>
                      <h3 className="ds-spec-heading">Spacing</h3>
                    </div>
                  </div>

                  <div className="ds-spacing-table-wrap">
                    <table className="ds-spacing-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Size</th>
                          <th>Pixels</th>
                          <th>Visual Scale</th>
                        </tr>
                      </thead>
                      <tbody>
                        {spacingTokens.map((sp) => (
                          <tr key={sp.name}>
                            <td><strong>{sp.name}</strong></td>
                            <td className="ds-mono">{sp.size}</td>
                            <td className="ds-mono">{sp.px}px</td>
                            <td>
                              {sp.px > 0 && (
                                <div
                                  className="ds-spacing-bar"
                                  style={{ width: `${sp.px}px` }}
                                />
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 4: Radius */}
              {activeTab === 'radius' && (
                <div className="ds-radius-grid">
                  <div className="ds-radius-box" style={{ borderRadius: '4px' }}>
                    <span style={{ fontSize: 'var(--ds-fs-sm)', fontWeight: 600 }}>radius-xs (4px)</span>
                    <span style={{ fontSize: 'var(--ds-fs-xs)', color: 'var(--text-muted)' }}>Micro elements</span>
                  </div>
                  <div className="ds-radius-box" style={{ borderRadius: '8px' }}>
                    <span style={{ fontSize: 'var(--ds-fs-sm)', fontWeight: 600 }}>radius-sm (8px)</span>
                    <span style={{ fontSize: 'var(--ds-fs-xs)', color: 'var(--text-muted)' }}>Badges, buttons</span>
                  </div>
                  <div className="ds-radius-box" style={{ borderRadius: '12px' }}>
                    <span style={{ fontSize: 'var(--ds-fs-sm)', fontWeight: 600 }}>radius-md (12px)</span>
                    <span style={{ fontSize: 'var(--ds-fs-xs)', color: 'var(--text-muted)' }}>Icon tiles, menus</span>
                  </div>
                  <div className="ds-radius-box" style={{ borderRadius: '16px' }}>
                    <span style={{ fontSize: 'var(--ds-fs-sm)', fontWeight: 600 }}>radius-default (16px)</span>
                    <span style={{ fontSize: 'var(--ds-fs-xs)', color: 'var(--text-muted)' }}>Inputs, cards</span>
                  </div>
                  <div className="ds-radius-box" style={{ borderRadius: '24px' }}>
                    <span style={{ fontSize: 'var(--ds-fs-sm)', fontWeight: 600 }}>radius-xl (24px)</span>
                    <span style={{ fontSize: 'var(--ds-fs-xs)', color: 'var(--text-muted)' }}>Modals &amp; drawers</span>
                  </div>
                  <div className="ds-radius-box" style={{ borderRadius: '9999px' }}>
                    <span style={{ fontSize: 'var(--ds-fs-sm)', fontWeight: 600 }}>radius-pill (full)</span>
                    <span style={{ fontSize: 'var(--ds-fs-xs)', color: 'var(--text-muted)' }}>Status pills, avatars</span>
                  </div>
                </div>
              )}

              {/* Tab 5: Effects */}
              {activeTab === 'effects' && (
                <div>
                  <div className="ds-ramp-label">Elevation Shadows</div>
                  <div className="ds-effects-grid">
                    <div className="ds-shadow-box" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
                      shadow-xs
                    </div>
                    <div className="ds-shadow-box" style={{ boxShadow: '0 4px 6px -1px rgba(0,0,0,0.08)' }}>
                      shadow-md
                    </div>
                    <div className="ds-shadow-box" style={{ boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
                      Box Shadow lg
                    </div>
                  </div>

                  <div className="ds-ramp-label">Interactive Focus Rings (Click to test)</div>
                  <div className="ds-focus-test-row">
                    <input className="ds-test-input" placeholder="Search employee (ring-brand)" />
                    <input className="ds-test-input" placeholder="Filter department (ring-brand)" />
                    <input className="ds-test-input" placeholder="Payroll date range (ring-brand)" />
                  </div>
                </div>
              )}

              {/* Tab 6: Buttons */}
              {activeTab === 'buttons' && (
                <div>
                  <div className="ds-ramp-label" style={{ marginBottom: '16px' }}>
                    Primary Button Variants (5 Sizes × 3 Icon Configurations)
                  </div>

                  <div className="ds-figma-button-frame">
                    <div className="ds-btn-variant-row">
                      <button className="ds-orange-btn size-xl">Click Here</button>
                      <button className="ds-orange-btn size-lg">Click Here</button>
                      <button className="ds-orange-btn size-md">Click Here</button>
                      <button className="ds-orange-btn size-sm">Click Here</button>
                      <button className="ds-orange-btn size-xs">Click Here</button>
                    </div>

                    <div className="ds-btn-variant-row">
                      <button className="ds-orange-btn size-xl">
                        Click Here <ArrowRight size={16} />
                      </button>
                      <button className="ds-orange-btn size-lg">
                        Click Here <ArrowRight size={15} />
                      </button>
                      <button className="ds-orange-btn size-md">
                        Click Here <ArrowRight size={14} />
                      </button>
                      <button className="ds-orange-btn size-sm">
                        Click Here <ArrowRight size={13} />
                      </button>
                      <button className="ds-orange-btn size-xs">
                        Click Here <ArrowRight size={12} />
                      </button>
                    </div>

                    <div className="ds-btn-variant-row">
                      <button className="ds-orange-btn size-xl">
                        <ArrowLeft size={16} /> Click Here
                      </button>
                      <button className="ds-orange-btn size-lg">
                        <ArrowLeft size={15} /> Click Here
                      </button>
                      <button className="ds-orange-btn size-md">
                        <ArrowLeft size={14} /> Click Here
                      </button>
                      <button className="ds-orange-btn size-sm">
                        <ArrowLeft size={13} /> Click Here
                      </button>
                      <button className="ds-orange-btn size-xs">
                        <ArrowLeft size={12} /> Click Here
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── SECTION 4: Crucial HRMS Features ── */}
        <section className="ds-section">
          <div className="ds-section-header">
            <span className="section-eyebrow">Core Product Capabilities</span>
            <h2 className="ds-section-title">Crucial HRMS features built on the system</h2>
            <p className="ds-section-body">
              Every module in the HRMS SaaS dashboard, from department costing and clock-in
              attendance to personalized birthdays and Banking API salary automation, was composed
              from these shared design tokens.
            </p>
          </div>

          <div className="ds-features-grid">
            {hrmsFeatures.map((feat) => {
              const IconComp = feat.icon
              return (
                <div key={feat.num} className="ds-feature-card">
                  <div className="ds-feature-top">
                    <div className="ds-feature-icon-box">
                      <IconComp size={20} />
                    </div>
                    <span className="ds-pill-tag">{feat.badge}</span>
                  </div>
                  <h3 className="ds-feature-title">{feat.title}</h3>
                  <p className="ds-feature-desc">{feat.desc}</p>
                </div>
              )
            })}
          </div>

          {/* Connected Apps & Attendance Statistics Strip */}
          <div className="ds-attendance-stats-bar">
            <div className="ds-att-stat-box">
              <span className="ds-att-stat-label">Present (9h+ Prod.)</span>
              <strong className="ds-att-stat-val" style={{ color: '#15803D' }}>21 Days</strong>
            </div>
            <div className="ds-att-stat-box">
              <span className="ds-att-stat-label">Half Day (&gt;50% Hrs)</span>
              <strong className="ds-att-stat-val" style={{ color: '#B45309' }}>2 Days</strong>
            </div>
            <div className="ds-att-stat-box">
              <span className="ds-att-stat-label">Absent (&lt;50% Hrs)</span>
              <strong className="ds-att-stat-val" style={{ color: '#B91C1C' }}>1 Day</strong>
            </div>
            <div className="ds-att-stat-box">
              <span className="ds-att-stat-label">Pending (Forgot Punch)</span>
              <strong className="ds-att-stat-val" style={{ color: '#4338CA' }}>1 Request</strong>
            </div>
            <div className="ds-att-stat-box">
              <span className="ds-att-stat-label">Leaves Left / Used</span>
              <strong className="ds-att-stat-val">14 / 4</strong>
            </div>
          </div>

          {/* Live Interactive Employee Clock Attendance & Banking API Card */}
          <div className="ds-comparison-wrapper" style={{ marginTop: '32px' }}>
            <div className="ds-comparison-header">
              <div>
                <strong style={{ fontSize: 'var(--ds-fs-body)', color: 'var(--text-primary)' }}>
                  Employee Attendance &amp; Productive Hours Log
                </strong>
                <div style={{ fontSize: 'var(--ds-fs-xs)', color: 'var(--text-muted)' }}>
                  Synced directly with Banking API for automated salary calculation
                </div>
              </div>
              <div className="ds-toggle-switch">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'on-time', label: 'On Time' },
                  { id: 'late', label: 'Late' },
                  { id: 'absent', label: 'Absent' }
                ].map((f) => (
                  <button
                    key={f.id}
                    className={`ds-toggle-btn ${attendanceFilter === f.id ? 'active' : ''}`}
                    onClick={() => setAttendanceFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ds-attendance-desktop-wrap" style={{ overflowX: 'auto' }}>
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Punch In</th>
                    <th>Punch Out</th>
                    <th>Break</th>
                    <th>Status</th>
                    <th>Hours Served</th>
                    <th>Productive Hr</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.name}>
                      <td>
                        <strong>{emp.name}</strong>
                        <div style={{ fontSize: 'var(--ds-fs-xs)', color: 'var(--text-muted)' }}>{emp.dept}</div>
                      </td>
                      <td className="ds-mono">{emp.punchIn}</td>
                      <td className="ds-mono">{emp.punchOut}</td>
                      <td className="ds-mono">{emp.breakTime}</td>
                      <td>
                        <span
                          className={`ds-status-pill status-${emp.status.toLowerCase().replace(' ', '-')}`}
                        >
                          {emp.status}
                        </span>
                      </td>
                      <td className="ds-mono">{emp.served}</td>
                      <td className="ds-mono"><strong>{emp.productive}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile-optimized Attendance Cards */}
            <div className="ds-attendance-mobile-list">
              {filteredEmployees.map((emp) => (
                <div key={emp.name} className="ds-att-mobile-card">
                  <div className="ds-att-mobile-top">
                    <span
                      className={`ds-status-pill ds-status-pill--sm status-${emp.status.toLowerCase().replace(' ', '-')}`}
                    >
                      {emp.status}
                    </span>
                    <div className="ds-att-mobile-name">{emp.name}</div>
                    <div className="ds-att-mobile-dept">{emp.dept}</div>
                  </div>
                  <div className="ds-att-mobile-grid">
                    <div className="ds-att-mobile-col">
                      <span className="ds-att-mobile-label">Punch In / Out</span>
                      <span className="ds-att-mobile-val">{emp.punchIn} - {emp.punchOut}</span>
                    </div>
                    <div className="ds-att-mobile-col">
                      <div className="ds-att-mobile-stack-item">
                        <span className="ds-att-mobile-label">Hours Served</span>
                        <span className="ds-att-mobile-val">{emp.served}</span>
                      </div>
                      <div className="ds-att-mobile-stack-item">
                        <span className="ds-att-mobile-label">Break</span>
                        <span className="ds-att-mobile-val">{emp.breakTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: Landing Page Variations (V1 vs V2) ── */}
        <section className="ds-section">
          <div className="ds-section-header">
            <span className="section-eyebrow">Marketing &amp; Access</span>
            <h2 className="ds-section-title">Two landing pages built to sell the HRMS</h2>
            <p className="ds-section-body">
              To market and provide access to the HRMS SaaS dashboard, two distinct landing page
              directions were created based on project goals, each highlighting product benefits
              and conversion differences.
            </p>
          </div>

          <div className="ds-landing-grid">
            <div className="ds-landing-card">
              <div className="ds-landing-card-header">
                <span style={{ fontSize: 'var(--ds-fs-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#4338CA' }}>
                  Version 01
                </span>
                <span className="ds-landing-tag">Dark Aurora Gradient</span>
              </div>
              <div
                className="ds-landing-image-slot has-image"
                onClick={() =>
                  setLightboxImage({
                    src: '/images/v1.png',
                    alt: 'HRMS Landing Page V1, Dark Aurora Gradient',
                    scrollable: true
                  })
                }
              >
                <ImageWithSkeleton
                  src="/images/v1.png"
                  alt="HRMS Landing Page V1, Dark Aurora Gradient"
                  className="ds-landing-preview-img"
                />
                <span className="ds-landing-expand-badge">
                  <Maximize2 size={14} />
                </span>
              </div>
              <div className="ds-landing-meta">
                <h4>Goals &amp; Benefits</h4>
                <ul>
                  <li>High-energy dark aurora gradient surfaces tailored for fast-growing tech &amp; SaaS startups.</li>
                  <li>Highlights automated Banking API salary runs and live attendance widgets above the fold.</li>
                </ul>
              </div>
            </div>

            <div className="ds-landing-card">
              <div className="ds-landing-card-header">
                <span style={{ fontSize: 'var(--ds-fs-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-primary)' }}>
                  Version 02
                </span>
                <span className="ds-landing-tag">Abstract Geometric Line Art</span>
              </div>
              <div
                className="ds-landing-image-slot has-image"
                onClick={() =>
                  setLightboxImage({
                    src: '/images/v2.png',
                    alt: 'HRMS Landing Page V2, Abstract Geometric Line Art',
                    scrollable: true
                  })
                }
              >
                <ImageWithSkeleton
                  src="/images/v2.png"
                  alt="HRMS Landing Page V2, Abstract Geometric Line Art"
                  className="ds-landing-preview-img"
                />
                <span className="ds-landing-expand-badge">
                  <Maximize2 size={14} />
                </span>
              </div>
              <div className="ds-landing-meta">
                <h4>Goals &amp; Benefits</h4>
                <ul>
                  <li>Clean abstract geometric line art and bold typography aimed at enterprise HR buyers.</li>
                  <li>Emphasizes department costing, client/project tracking, and compliance clarity.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 5B: Big Visuals Showcase ── */}
        <section className="ds-section">
          <div className="ds-section-header">
            <span className="section-eyebrow">Product Visuals</span>
            <h2 className="ds-section-title">Connected SaaS Dashboard &amp; Payroll App</h2>
            <p className="ds-section-body">
              High-resolution showcase frames connecting the HRMS SaaS Dashboard, the Payroll App
              (Figma), and full employee attendance &amp; Banking API workflows.
            </p>
          </div>

          <div className="ds-visuals-stack">
            <div className="ds-visual-card-1416 ds-visual-card-1416--fullbleed">
              <div
                className="ds-visual-slot-1416 has-image"
                onClick={() =>
                  setLightboxImage({
                    src: '/images/Mockup 12.png',
                    alt: 'Connected Payroll App & Banking API Mockup',
                    scrollable: false
                  })
                }
                style={{ cursor: 'zoom-in' }}
              >
                <ImageWithSkeleton
                  src="/images/Mockup 12.png"
                  alt="Connected Payroll App & Banking API Mockup"
                  className="ds-visual-1416-img"
                  wrapperStyle={{ height: 'auto' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 6: Severity Decision ── */}
        <section className="ds-section">
          <div className="ds-section-header">
            <span className="section-eyebrow">Severity Semantics</span>
            <h2 className="ds-section-title">Attendance &amp; payroll status decided once</h2>
            <p className="ds-section-body">
              Absent, Late, and On Time states appear across attendance tables, employee details,
              and payroll alerts. Each state became a token with a fixed colour, icon, and weight so
              status never relies on colour alone.
            </p>
          </div>

          <div className="ds-live-severity-box">
            <div className="ds-severity-toggles">
              <button
                className={`ds-severity-pill ${selectedSeverity === 'critical' ? 'active-critical' : ''}`}
                onClick={() => setSelectedSeverity('critical')}
              >
                Absent / Blocked
              </button>
              <button
                className={`ds-severity-pill ${selectedSeverity === 'warning' ? 'active-warning' : ''}`}
                onClick={() => setSelectedSeverity('warning')}
              >
                Late Arrival
              </button>
              <button
                className={`ds-severity-pill ${selectedSeverity === 'healthy' ? 'active-healthy' : ''}`}
                onClick={() => setSelectedSeverity('healthy')}
              >
                On Time / Synced
              </button>
            </div>

            <div className="ds-live-severity-body">
              <div
                className="ds-alert-row-component"
                style={{
                  background: curSeverity.bgClass,
                  borderColor: curSeverity.borderClass
                }}
              >
                <div className="ds-alert-row-left">
                  <span
                    className="ds-alert-badge"
                    style={{ background: curSeverity.badgeBg, color: curSeverity.badgeText }}
                  >
                    <CurSeverityIcon size={14} />
                    {curSeverity.label}
                  </span>
                  <div>
                    <div className="ds-alert-title">{curSeverity.title}</div>
                    <div className="ds-alert-meta">{curSeverity.account}</div>
                  </div>
                </div>

                <div className="ds-alert-actions">
                  <button className="ds-btn-mini">View Details</button>
                  <button className="ds-btn-mini">Approve</button>
                </div>
              </div>

              {/* Mobile 2x2 Severity Spec Grid */}
              <div className="ds-severity-mobile-grid">
                <div className="ds-sev-mobile-cell">
                  <span className="ds-sev-mobile-label">Token</span>
                  <code>{curSeverity.token}</code>
                </div>
                <div className="ds-sev-mobile-cell">
                  <span className="ds-sev-mobile-label">Colour</span>
                  <code>
                    {selectedSeverity === 'critical'
                      ? 'error (#EF4444)'
                      : selectedSeverity === 'warning'
                        ? 'warning (#F59E0B)'
                        : 'success (#10B981)'}
                  </code>
                </div>
                <div className="ds-sev-mobile-cell">
                  <span className="ds-sev-mobile-label">Icon</span>
                  <code>
                    {selectedSeverity === 'critical'
                      ? 'octagon-alert'
                      : selectedSeverity === 'warning'
                        ? 'triangle-alert'
                        : 'circle-check'}
                  </code>
                </div>
                <div className="ds-sev-mobile-cell">
                  <span className="ds-sev-mobile-label">Weight</span>
                  <code>{selectedSeverity === 'healthy' ? '400' : '500'}</code>
                </div>
              </div>

              <table className="ds-spec-table">
                <thead>
                  <tr>
                    <th>Token</th>
                    <th>Colour</th>
                    <th>Icon</th>
                    <th>Weight</th>
                    <th>Rule</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>severity.critical</code></td>
                    <td>error (#EF4444)</td>
                    <td>octagon-alert</td>
                    <td>500</td>
                    <td>Absent or missing punch blocking Banking API payroll</td>
                  </tr>
                  <tr>
                    <td><code>severity.warning</code></td>
                    <td>warning (#F59E0B)</td>
                    <td>triangle-alert</td>
                    <td>500</td>
                    <td>Late punch-in or extended break threshold</td>
                  </tr>
                  <tr>
                    <td><code>severity.healthy</code></td>
                    <td>success (#10B981)</td>
                    <td>circle-check</td>
                    <td>400</td>
                    <td>On-time attendance &amp; productive hours verified</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── SECTION 7: Before vs After Table Actions ── */}
        <section className="ds-section">
          <div className="ds-section-header">
            <span className="section-eyebrow">Interaction Refinement</span>
            <h2 className="ds-section-title">Secondary buttons fill, and so does hover</h2>
            <p className="ds-section-body">
              Outline buttons disappeared inside dense employee and payroll tables, especially when HR
              scanned 120+ employees for pending punch approvals and salary runs. Replacing them
              with filled secondary buttons and a solid dark hover fill made every row action
              immediately scannable across all 20+ HRMS screens.
            </p>
          </div>

          <div className="ds-comparison-wrapper">
            <div className="ds-comparison-header">
              <span style={{ fontSize: 'var(--ds-fs-sm)', fontWeight: 500, color: 'var(--text-muted)' }}>
                Department Payroll &amp; Approval Queue (₹20,19,800.00 Total Net Pay)
              </span>
              <div className="ds-toggle-switch">
                <button
                  className={`ds-toggle-btn ${comparisonMode === 'before' ? 'active' : ''}`}
                  onClick={() => setComparisonMode('before')}
                >
                  Before (Outline)
                </button>
                <button
                  className={`ds-toggle-btn ${comparisonMode === 'after' ? 'active' : ''}`}
                  onClick={() => setComparisonMode('after')}
                >
                  After (Filled + Hover)
                </button>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Employees</th>
                    <th>Est. Net Pay</th>
                    <th>Pending Punches</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { dept: 'Development', count: 42, pay: '₹7,85,000', pending: '6 Pending' },
                    { dept: 'Faculty', count: 50, pay: '₹9,10,400', pending: '9 Pending' },
                    { dept: 'UI/UX Design', count: 28, pay: '₹3,24,400', pending: '2 Pending' }
                  ].map((row) => (
                    <tr key={row.dept}>
                      <td><strong>{row.dept}</strong></td>
                      <td>{row.count}</td>
                      <td className="ds-mono">{row.pay}</td>
                      <td>
                        <span className="ds-status-pill status-late">{row.pending}</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={comparisonMode === 'before' ? 'ds-compare-btn-before' : 'ds-compare-btn-after'}
                          onClick={() => setSelectedDeptRow(row)}
                        >
                          Review &amp; Pay
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedDeptRow && (
              <div className="ds-comparison-footer">
                <span>
                  ✓ Selected <strong>{selectedDeptRow.dept}</strong> ({selectedDeptRow.count} employees ·{' '}
                  {selectedDeptRow.pay}), {selectedDeptRow.pending} ready for manager approval &amp; Banking API payout.
                </span>
                <button
                  type="button"
                  className="ds-btn-mini"
                  onClick={() => setSelectedDeptRow(null)}
                >
                  Clear
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ── SECTION 8: AI-Ready Documentation ── */}
        <section className="ds-section">
          <div className="ds-section-header">
            <span className="section-eyebrow">Documentation</span>
            <h2 className="ds-section-title">Specs written for engineers and AI assistants</h2>
            <p className="ds-section-body">
              Clear semantic token rules meant engineers could assemble new HRMS views, from
              project client counters to Banking API salary triggers, without design handoff delays.
            </p>
          </div>

          <div className="ds-ai-doc-card">
            <div className="ds-ai-token-header">
              <span className="ds-ai-token-name">payroll.banking_api.ready</span>
              <span className="ds-pill-tag badge-highlight">Semantic Rule Spec</span>
            </div>

            <div className="ds-ai-doc-grid">
              <div className="ds-ai-doc-col">
                <h4>Meaning</h4>
                <p>Employee attendance &amp; hours verified for payout.</p>
              </div>
              <div className="ds-ai-doc-col">
                <h4>Use for</h4>
                <p>Automated salary disbursement via Banking API.</p>
              </div>
              <div className="ds-ai-doc-col">
                <h4>Don’t use for</h4>
                <p>Unverified punch-in logs with missing punch-out.</p>
              </div>
              <div className="ds-ai-doc-col">
                <h4>Pairs with</h4>
                <p>Circle check icon, productive hours badge.</p>
              </div>
            </div>

            <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: 'var(--ds-fs-xs)', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
                Produces live output:
              </div>
              <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '14px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ background: '#DCFCE7', color: '#15803D', padding: '3px 10px', borderRadius: '9999px', fontSize: 'var(--ds-fs-xs)', fontWeight: 600 }}>
                  Payroll Ready
                </span>
                <span style={{ fontSize: 'var(--ds-fs-sm)', color: '#166534', fontWeight: 500 }}>
                  67 employees verified · Automated Banking API transfer queued
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 10: Retrospective (Clean editorial block matching reference) ── */}
        <section className="ds-section ds-retrospective-editorial">
          <h2 className="ds-metrics-heading">What I’d carry forward</h2>
          <p className="ds-retrospective-text">
            Building the HRMS design system alongside engineering taught me to ground every
            component in real operational workflows, punch-in/out edge cases, department costing,
            and Banking API payroll automation, rather than abstracting components too early.
          </p>
        </section>
      </div>

      {/* ── Portfolio Footer ── */}
      <ContactFooter />
    </div>
  )
}

export default DesignSystem

