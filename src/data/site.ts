export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  name: 'Nexora Digital Solutions',
  brand: 'NEXORA',
  brandSub: 'DIGITAL SOLUTIONS',
  role: 'Web Development, SEO & Digital Marketing Agency',
  positioning: 'Web Development • SEO • Digital Marketing',
  founder: 'Mohammad Dawod Hossen',
  founderRole: 'Founder & Lead Digital Strategist',
  location: 'Dhaka, Bangladesh',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://dawod.online').replace(/\/$/, ''),
  // TODO: Replace with your agency business email & WhatsApp number
  email: 'hello@nexoradigital.com',
  whatsappHref: 'https://wa.me/8801000000000',
  whatsappLabel: 'WhatsApp Consultation',
  linkedin: 'https://linkedin.com/in/dawodanalyst/',
  aboutVisual: {
    src: '/images/nexora-about.jpg',
    alt: 'Nexora Digital Solutions — layered website architecture and digital growth visual',
    width: 1024,
    height: 1024,
  },
  photo: {
    src: '/images/mohammad-dawod-hossen.webp',
    thumb: '/images/mohammad-dawod-hossen-sm.webp',
    alt: 'Mohammad Dawod Hossen — Founder of Nexora Digital Solutions',
    width: 500,
    height: 500,
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'Process', href: '/#process' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavLink[],
  footerNav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavLink[],
};

export const contactConfig = {
  endpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() ?? '',
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '',
  supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '',
  services: [
    'Web Development',
    'SEO',
    'Digital Marketing',
    'Website + SEO',
    'Website + Digital Marketing',
    'Complete Digital Growth',
    'Other',
  ],
  budgets: ['Under $500', '$500–$1,000', '$1,000–$3,000', '$3,000+', "Let's Discuss"],
};
