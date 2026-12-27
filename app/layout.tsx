import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Happy birthday, my love ♡', template: '%s · For my favorite person' },
  description: 'A little corner of the internet, filled with love and birthday surprises.',
};

export const viewport: Viewport = {
  themeColor: '#fcf5ef',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header shell">
          <nav aria-label="Main navigation">
            <Link href="/" className="brand"><span aria-hidden="true">♡</span> For my favorite person</Link>
            <Link href="/#surprises" className="nav-link">Your surprises <span aria-hidden="true">↓</span></Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer shell">Made with love, for you. Always. <span aria-hidden="true">♡</span></footer>
      </body>
    </html>
  );
}
