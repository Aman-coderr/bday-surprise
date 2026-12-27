import type { Metadata } from 'next';
import Link from 'next/link';
import { Sky } from '../experience/motion';
import { Arcade } from './arcade';
import { CatchKisses } from './catch-kisses';

export const metadata: Metadata = { title: 'A little love arcade' };

export default function PlayPage() {
  return <main className="shell story-page">
    <Link className="back-link" href="/">← Back to the birthday</Link>
    <header className="story-heading">
      <Sky /><h1>A little love <em>arcade.</em></h1>
      <p>A few things to do whenever you need a smile.</p>
    </header>
    <Arcade />
    <CatchKisses />
  </main>;
}
