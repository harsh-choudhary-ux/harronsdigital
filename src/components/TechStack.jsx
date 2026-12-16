import ScrollReveal from './ScrollReveal'
import './TechStack.css'

const stackGroups = [
  {
    category: 'Design & Research',
    items: [
      {
        name: 'Figma',
        icon: (
          <svg width="16" height="16" viewBox="0 0 38 57" fill="none" aria-hidden="true">
            <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" fill="#1ABCFE" />
            <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z" fill="#0ACF83" />
            <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
            <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
            <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
          </svg>
        ),
      },
      {
        name: 'FigJam',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="12" height="12" rx="3" fill="#A259FF" />
            <path d="M5 9.5c1.5-2 2.5-3 3-3s1.2 1.8 2 1.8 1-.8 1.3-1.3" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'Adobe Photoshop',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="14" height="14" rx="3" fill="#001E36" stroke="#31A8FF" strokeWidth="1" />
            <text x="8" y="11" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#31A8FF" fontFamily="sans-serif">Ps</text>
          </svg>
        ),
      },
      {
        name: 'Miro',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="14" height="14" rx="3" fill="#FFD02F" />
            <path d="M4.2 12L6 4h1.6L6.6 12H4.2Zm3.4 0l1.6-8h1.6l-1.2 8H7.6Zm3.2 0l1-6h1.2l-.6 6h-1.6Z" fill="#050038" />
          </svg>
        ),
      },
      {
        name: 'Hotjar',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M9.5 1.5C9.5 4.8 6 5.8 6 9.2c0 1.9 1.2 3.3 3 3.3-.7-1-.6-2.2.4-3.1.9-.8 1.8-1.9 1.8-3.5 1.4 1.1 2.3 2.8 2.3 4.7 0 2.7-2.2 4.4-5 4.4-2.9 0-5-2-5-4.9 0-3.5 3.1-5.1 6-8.6Z" fill="#FF3C00" />
          </svg>
        ),
      },
      {
        name: 'UserTesting',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" stroke="#5C59E8" strokeWidth="1.6" />
            <circle cx="8" cy="6.5" r="2" fill="#5C59E8" />
            <path d="M4.8 12.2c.7-1.4 1.8-2 3.2-2s2.5.6 3.2 2" stroke="#5C59E8" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'AI Tools',
    items: [
      {
        name: 'Claude',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" stroke="#D97757" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'Claude Code',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="1.5" y="2.5" width="13" height="11" rx="2.5" stroke="#D97757" strokeWidth="1.4" />
            <path d="M4.5 6.2L6.8 8 4.5 9.8M8 10h3.5" stroke="#D97757" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: 'Cursor',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 1.5L14 5v6l-6 3.5L2 11V5l6-3.5Z" fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M8 1.5v13M2 5l6 3.5L14 5" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        name: 'Antigravity',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2L13.5 13.5 8 10.5 2.5 13.5 8 2Z" fill="#60A5FA" />
          </svg>
        ),
      },
      {
        name: 'Lovable',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 13.8S2.2 10 2.2 5.6A3.3 3.3 0 0 1 8 3.6a3.3 3.3 0 0 1 5.8 2c0 4.4-5.8 8.2-5.8 8.2Z" fill="#FF5C8A" />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'Development & UI',
    items: [
      {
        name: 'React',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="1.4" fill="#61DAFB" />
            <ellipse cx="8" cy="8" rx="6.5" ry="2.5" stroke="#61DAFB" strokeWidth="1.1" />
            <ellipse cx="8" cy="8" rx="6.5" ry="2.5" stroke="#61DAFB" strokeWidth="1.1" transform="rotate(60 8 8)" />
            <ellipse cx="8" cy="8" rx="6.5" ry="2.5" stroke="#61DAFB" strokeWidth="1.1" transform="rotate(120 8 8)" />
          </svg>
        ),
      },
      {
        name: 'TypeScript',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="1.5" y="1.5" width="13" height="13" rx="2.5" fill="#3178C6" />
            <text x="8.5" y="11.5" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#FFFFFF" fontFamily="sans-serif">TS</text>
          </svg>
        ),
      },
      {
        name: 'HTML',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 2h11l-1 10.5L8 14l-4.5-1.5L2.5 2Z" fill="#E34F26" />
            <path d="M5.2 5.2h5.6M5.4 8h5.2M5.8 10.8L8 11.5l2.2-.7" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'CSS',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 2h11l-1 10.5L8 14l-4.5-1.5L2.5 2Z" fill="#1572B6" />
            <path d="M5.2 5.2h5.6M5.4 8h5.2M5.8 10.8L8 11.5l2.2-.7" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'WordPress',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" stroke="#38BDF8" strokeWidth="1.4" />
            <path d="M4.2 5.5l2 5.8 1.8-4.5 1.8 4.5 2-5.8" stroke="#38BDF8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: 'Shopify',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 5l8-.8 1 9.5-8.5.8L4 5Z" fill="#95BF47" />
            <path d="M6.2 4.8V4a1.8 1.8 0 0 1 3.6 0v.6" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'shadcn/ui',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M12.5 8L8 12.5M12.5 3.5L3.5 12.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: 'Aceternity UI',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2l5 12H3L8 2Z" stroke="#A78BFA" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="8" cy="9.5" r="1.4" fill="#A78BFA" />
          </svg>
        ),
      },
      {
        name: 'Magic UI',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 1.5l1.6 4.4L14 7.5l-4.4 1.6L8 13.5 6.4 9.1 2 7.5l4.4-1.6L8 1.5Z" fill="#F472B6" />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'Collaboration',
    items: [
      {
        name: 'Jira',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8.5 2L14 7.5 11.5 10 8.5 7 5.5 10 3 7.5 8.5 2Z" fill="#2684FF" />
            <path d="M8.5 7.5L11.5 10.5 8.5 13.5 5.5 10.5 8.5 7.5Z" fill="#0052CC" />
          </svg>
        ),
      },
      {
        name: 'Notion',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="12" height="12" rx="2" fill="#FFFFFF" />
            <path d="M5.2 11.5V4.8h1.5l2.6 4.1V4.8h1.5v6.7H9.3L6.7 7.4v4.1H5.2Z" fill="#171717" />
          </svg>
        ),
      },
      {
        name: 'Slack',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="5" cy="5" r="1.4" fill="#36C5F0" />
            <circle cx="11" cy="5" r="1.4" fill="#2EB67D" />
            <circle cx="11" cy="11" r="1.4" fill="#ECB22E" />
            <circle cx="5" cy="11" r="1.4" fill="#E01E5A" />
          </svg>
        ),
      },
      {
        name: 'Microsoft Teams',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="2" y="4" width="8.5" height="8.5" rx="2" fill="#5059C9" />
            <circle cx="12" cy="5.5" r="1.8" fill="#7B83EB" />
            <path d="M10.5 8.5h3a1.5 1.5 0 0 1 1.5 1.5v2a1 1 0 0 1-1 1h-3.5" fill="#7B83EB" />
            <text x="6.2" y="10.4" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="#FFFFFF" fontFamily="sans-serif">T</text>
          </svg>
        ),
      },
      {
        name: 'Google Workspace',
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M14.2 8.2c0-.5 0-.9-.1-1.3H8v2.6h3.5a3 3 0 0 1-1.3 2v1.6h2.1c1.2-1.1 1.9-2.8 1.9-4.9Z" fill="#4285F4" />
            <path d="M8 14.5c1.7 0 3.2-.6 4.3-1.6l-2.1-1.6c-.6.4-1.3.6-2.2.6-1.7 0-3.1-1.1-3.6-2.7H2.2v1.7A6.5 6.5 0 0 0 8 14.5Z" fill="#34A853" />
            <path d="M4.4 9.2a3.9 3.9 0 0 1 0-2.4V5.1H2.2a6.5 6.5 0 0 0 0 5.8l2.2-1.7Z" fill="#FBBC05" />
            <path d="M8 4.1c1 0 1.8.3 2.5 1l1.8-1.8A6.5 6.5 0 0 0 2.2 5.1l2.2 1.7C4.9 5.2 6.3 4.1 8 4.1Z" fill="#EA4335" />
          </svg>
        ),
      },
    ],
  },
]

const TechStack = () => {
  return (
    <section className="tech-stack-section" id="tech-stack">
      <div className="tech-stack-container">
        <ScrollReveal>
          <div className="tech-stack-inner">
            <h2 className="tech-stack-heading">Tech stack</h2>

            <div className="tech-stack-groups">
              {stackGroups.map((group) => (
                <div key={group.category} className="tech-stack-group">
                  <p className="tech-stack-category">{group.category}</p>
                  <div className="tech-stack-items">
                    {group.items.map((item) => (
                      <div key={item.name} className="tech-stack-item">
                        <span className="tech-stack-icon">{item.icon}</span>
                        <span className="tech-stack-name">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default TechStack
