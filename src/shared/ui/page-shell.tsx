import { BackToTop } from './back-to-top';
import { ScrollMotion } from './scroll-motion';
import { Footer } from './footer';
import type { ReactNode } from 'react';
import { Preferences } from './preferences';
import { Navigation } from './navigation';
export function PageShell({
  children,
  current,
}: Readonly<{
  children: ReactNode;
  current: '/' | '/about' | '/projects' | '/resume' | '/privacy' | '/contact';
}>) {
  return (
    <div className="sheet mx-auto">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="masthead flex items-center justify-between flex-wrap">
        <span className="monogram" aria-hidden="true">
          HS<span>.</span>
        </span>
        <Navigation current={current} />
        <Preferences />
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <BackToTop />
      <ScrollMotion />
    </div>
  );
}
