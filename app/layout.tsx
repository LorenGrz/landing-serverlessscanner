import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import KitScripts from '@/components/KitScripts';
import { asset } from '@/lib/site';

// The page is built on the taste-skill kit (public/assets, unedited copies): its stylesheets load as
// plain files in this order, then the brand palette (start.mjs brand, the landing's own colours) and the
// page CSS. See AGENTS.md, "Diseño".

export const metadata: Metadata = {
  metadataBase: new URL('https://lorengrz.github.io/landing-serverlessscanner/'),
  title: 'Serverless Scanner: plan de migración a AWS serverless para CTOs',
  description:
    'Analiza tu infraestructura SaaS y devuelve un score de preparación, el ahorro estimado por servicio y un roadmap de 30 días con código SAM.',
  icons: { icon: { url: asset('favicon.svg'), type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    title: 'Serverless Scanner: plan de migración a AWS serverless para CTOs',
    description: 'Score de preparación serverless, ahorro estimado y roadmap de 30 días para tu stack.',
    images: [{ url: 'share.jpg', width: 1440, height: 900 }],
  },
  twitter: { card: 'summary_large_image' },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f7f9fb',
};

const KIT_CSS = [
  'assets/system.css',
  'assets/ui/cards.css',
  'assets/motion/motion.css',
  'assets/backgrounds/backgrounds.css',
  'assets/layout/layout.css',
  'assets/icons/icon.css',
  'assets/ui/base.css',
  'assets/ui/window/fragment.css',
  'assets/ui/code/fragment.css',
  'assets/ui/files/fragment.css',
  'assets/ui/checklist/fragment.css',
  'assets/ui/notify/fragment.css',
  'assets/ui/toggles/fragment.css',
  'assets/diagrams/diagram.css',
];

// start.mjs brand --page software --bg "#f7f9fb" --ink "#191c1e" --accent "#8a5100" --surface "#ffffff"
//   --muted "#45464d" --type funnel --radius sharp, kept as printed
const PALETTE = `:root {
  --p-bg: #f7f9fb; --p-surface: #ffffff; --p-ink: #191c1e; --p-muted: #45464d;
  --p-accent: #8a5100; --p-accent-ink: #f7f9fb; --p-action: #8a5100; --p-action-ink: #f7f9fb;
  --p-inv-bg: #191c1e; --p-inv-surface: #26292b; --p-inv-ink: #f7f9fb; --p-inv-muted: #9a9d9f;
  --p-inv-accent: #f7f9fb; --p-inv-accent-ink: #191c1e; --p-inv-action: #f7f9fb; --p-inv-action-ink: #191c1e;
  --font-display: "Funnel Display", system-ui, sans-serif;
  --font-text: "Funnel Sans", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --ly-scale: 0.98;
}`;

// the hero's entrance and the moments' guard, before the first paint (taste starter.html)
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-radius="sharp"
      data-ground="sage"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400..700&family=Funnel+Sans:wght@400..600&family=DM+Mono:wght@400;500&display=swap"
        />
        {KIT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={asset(href)} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
        <link rel="stylesheet" href={asset('page.css')} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src={asset('assets/backgrounds/backgrounds.js')} />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
        <link rel="modulepreload" href={asset('assets/moments/moments.js')} />
        <link rel="modulepreload" href={asset('assets/moments/lib.js')} />
        <link rel="modulepreload" href={asset('assets/moments/iris-opens/moment.js')} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
