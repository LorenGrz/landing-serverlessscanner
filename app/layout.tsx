import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import { KitMotion } from '@/components/KitMotion';
import { BASE, SITE_URL } from '@/lib/base';
import './globals.css';

// The app's own type: Inter for everything (ServerlessScanner frontend/index.html).
const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

const title = 'Serverless Scanner: qué de tu SaaS conviene pasar a AWS serverless';
const description =
  'Contás qué stack usa tu producto y qué problemas tiene, y te devuelve qué conviene migrar a AWS serverless, cuánto ahorrarías y un plan de 30 días.';
const shareImage = `${SITE_URL}screenshot-new-analysis.png`;

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' } },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    images: [{ url: shareImage, width: 1440, height: 900, alt: 'La pantalla New Analysis de Serverless Scanner.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export const viewport: Viewport = {
  themeColor: '#f7f9fb',
};

// The hero's words wait for motion.js instead of flashing (taste motion layer, hero entrance).
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-motion=""
      className={inter.variable}
      // the head script and motion.js add classes to <html> before React hydrates
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href={`${BASE}/assets/motion/motion.css`} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
      </head>
      <body className="bg-background font-body text-on-surface antialiased">
        {children}
        <KitMotion />
      </body>
    </html>
  );
}
