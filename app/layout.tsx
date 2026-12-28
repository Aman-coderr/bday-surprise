import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { AudioControls, SoundProvider } from './experience/sound';
import { HeartTrail } from './memories/story-motion';
import './globals.css';
import './experience.css';
import './story.css';

export const metadata: Metadata = {
  title: { default: 'Happy birthday, my love ♡', template: '%s · For my favorite person' },
  description: 'A little corner of the internet, filled with love and birthday surprises.',
};

export const viewport: Viewport = {
  themeColor: '#fcf5ef',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SoundProvider>
          <HeartTrail />
          <header className="site-header shell">
            <nav aria-label="Main navigation">
              <Link href="/" className="brand"><span aria-hidden="true">♡</span> For my favorite person</Link>
              <div className="nav-links"><Link href="/#surprises" className="nav-link">Surprises</Link><Link href="/play" className="nav-link" prefetch={false}>Play</Link><Link href="/memories" className="nav-link" prefetch={false}>Memories</Link></div>
              <AudioControls />
            </nav>
          </header>
          {children}
          <footer className="site-footer shell">Made with love, for you. Always. <span aria-hidden="true">♡</span></footer>
        </SoundProvider>
      </body>
    </html>
  );
}
