// Design tokens and brand configuration
export const brandConfig = {
  name: 'Qubic International Travel',
  tagline: 'Your World, Simplified.',
  description: 'Premium travel services including visa assistance, curated destinations, and expert travel guides.',
  
  // Social links
  social: {
    facebook: 'https://facebook.com/qubictravel',
    instagram: 'https://instagram.com/qubictravel',
    twitter: 'https://twitter.com/qubictravel',
    linkedin: 'https://linkedin.com/company/qubictravel',
  },
  
  // Contact info
  contact: {
    email: 'hello@qubictravel.com',
    phone: '+1 (555) 123-4567',
    whatsapp: '+15551234567',
    address: '123 Travel Street, Suite 100, New York, NY 10001',
    hours: 'Mon-Fri 9am-6pm EST',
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