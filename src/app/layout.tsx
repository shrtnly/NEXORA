import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { site } from '@/data/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  themeColor: '#071B2B',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description:
    'Innovex Digital Solutions provides web development, SEO and digital marketing services helping businesses build a stronger online presence and grow digitally.',
  authors: [{ name: site.name, url: site.url }],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    siteName: site.name,
    url: site.url,
    title: `${site.name} | ${site.role}`,
    description:
      'Web development, SEO and digital marketing services by Innovex Digital Solutions helping businesses build a stronger online presence and grow digitally.',
    images: [
      {
        url: '/images/innovex-logo.png',
        width: 500,
        height: 500,
        alt: `${site.name} Logo`,
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: `${site.name} | ${site.role}`,
    description:
      'Web development, SEO and digital marketing services by Innovex Digital Solutions.',
    images: ['/images/innovex-logo.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/favicon.svg`,
        email: site.email,
        telephone: '+8801894211115',
        sameAs: [site.linkedin],
        founder: { '@id': `${site.url}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${site.url}/#person`,
        name: site.founder,
        url: site.url,
        image: `${site.url}/images/mohammad-dawod-hossen.png`,
        jobTitle: site.founderRole,
        worksFor: { '@id': `${site.url}/#organization` },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dhaka',
          addressCountry: 'BD',
        },
        sameAs: [site.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: 'en',
        publisher: { '@id': `${site.url}/#organization` },
      },
    ],
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
