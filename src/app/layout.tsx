import { preferenceScript } from './preference-script';
import { origin } from './seo';
import './endnote.css';
import './folio.css';
import type { ReactNode } from 'react';
import Script from 'next/script';
import './globals.css';
export const metadata = {
  metadataBase: new URL(origin ?? 'http://localhost:3000'),
  title: 'Hashan Sooriyage',
};
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body>
        <div className="paper-layers" aria-hidden="true">
          <div className="paper" />
          <div className="paper-cap" />
        </div>
        {children}
        <Script src="/paper.js" strategy="afterInteractive" />
        <Script src="/metrics.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
