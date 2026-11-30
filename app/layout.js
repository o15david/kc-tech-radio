import './globals.css';

export const metadata = {
  title: 'KC Tech Radio — Kansas City Tech, Business & AI News, 24/7',
  description:
    'A deterministic, template-driven streaming radio station: Kansas City tech and business news, AI headlines, and world news at the top of every hour.',
  // PWA / Add to Home Screen (Nov 30, 2026). The manifest lives in
  // public/manifest.webmanifest; icons in public/icons/ plus the
  // apple-touch-icon at the public root. No service worker on purpose:
  // iOS Add to Home Screen needs none, and the live playlist, API and
  // appleWebApp below emits apple-mobile-web-app-title,
  // apple-mobile-web-app-status-bar-style and mobile-web-app-capable;
  // `other` adds the legacy apple-mobile-web-app-capable that iOS
  // Safari still keys Add to Home Screen standalone mode on.
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'KC Tech Radio',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  other: {
    'apple-mobile-web-app-capable': 'yes',
  },
};

export const viewport = {
  themeColor: '#0a0705',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
