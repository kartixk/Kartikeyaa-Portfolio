import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Providers from '@/components/Providers';
import AppShell from '@/components/AppShell';
import { SITE } from '@/lib/site';
import './globals.css';

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const instrumentSerif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  keywords: [
    'B Venkata Sai Kartikeya',
    'Kartikeya',
    'Kartikeya Portfolio',
    'B Venkata Sai Kartikeya Portfolio',
    'Full Stack Developer',
    'MERN Stack Developer',
    'React Developer',
    'Next.js Developer',
    'Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'IoT Developer',
    'Machine Learning',
    'Three.js',
    'Developer in Visakhapatnam',
    'Web Developer India',
  ],
  alternates: { canonical: '/' },
  verification: {
    google: 'google2d04dff219c6a536',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE.url,
    siteName: SITE.shortName,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE.title }],
  },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description, images: ['/opengraph-image'] },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-64.png?v=5', sizes: '64x64', type: 'image/png' },
      { url: '/icon-512.png?v=5', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png?v=5', sizes: '180x180', type: 'image/png' }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0d0a' },
    { media: '(prefers-color-scheme: light)', color: '#f6f1e6' },
  ],
  width: 'device-width',
  initialScale: 1,
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: SITE.url,
  jobTitle: 'Full Stack Developer',
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'GITAM University',
  },
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Tailwind CSS',
    'Three.js',
    'Machine Learning',
    'Internet of Things (IoT)',
    'REST APIs',
  ],
  email: `mailto:${SITE.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Visakhapatnam', addressCountry: 'IN' },
  sameAs: [SITE.github, SITE.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
        {process.env.VERCEL ? <SpeedInsights /> : null}
        <Script src="https://bestportfolio.in/badge.js" data-portfolio="b-venkata-sai-kartikeya" strategy="afterInteractive" />
      </body>
    </html>
  );
}
