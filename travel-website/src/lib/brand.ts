// Design tokens and brand configuration
export const brandConfig = {
  name: 'Travel information',
  tagline: 'Travel information and services.',
  description: 'Browse published travel information and available services.',

  // Social links
  social: {},

  // Contact info
  contact: {
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    hours: '',
  },

  // Navigation
  nav: {
    main: [
      { href: '/', label: 'Home' },
      { href: '/services', label: 'Services' },
      { href: '/destinations', label: 'Destinations' },
      { href: '/guides', label: 'Guides' },
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
    ],
    footer: {
      company: [
        { href: '/about', label: 'About Us' },
        { href: '/careers', label: 'Careers' },
        { href: '/press', label: 'Press' },
        { href: '/blog', label: 'Blog' },
      ],
      support: [
        { href: '/contact', label: 'Contact Us' },
        { href: '/faq', label: 'FAQ' },
        { href: '/help', label: 'Help Center' },
      ],
      legal: [
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/terms', label: 'Terms of Service' },
        { href: '/cookies', label: 'Cookie Policy' },
      ],
    },
  },
} as const

export type BrandConfig = typeof brandConfig
