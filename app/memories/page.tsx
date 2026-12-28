import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { birthday } from '../birthday-content';
import { OpenWhen, TogetherSince } from './memory-interactions';
import { BeautyTribute, FirstMeeting, KissEnvelope, PhotoFinale, Scrapbook, Universe, Wallet } from './story-chapters';
import { NightLights } from './story-motion';

export const metadata: Metadata = { title: 'Our memories' };

const chapters = [
  ['first-meeting', 'First meeting'], ['portrait', 'Through my eyes'], ['kiss', 'A secret kiss'],
  ['universe', 'Our little universe'], ['scrapbook', 'Scrapbook'], ['wallet', 'Keepsake'], ['forever', 'One more hug'],
];

export default function MemoriesPage() {
  const earlierMemories = birthday.memories.filter(memory => memory.photo || memory.caption);
  return <main className="memory-story">
    <header className="memory-masthead night-paper">
      <div className="shell">
        <NightLights count={24} />
        <Link className="back-link" href="/">← Back to your birthday</Link>
        <h1>Our <em>memories.</em></h1>
        <p className="handwriting">The little things I want to keep forever.</p>
        <nav aria-label="Memory chapters">{chapters.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}</nav>
      </div>
    </header>
    {birthday.relationshipStart && <div className="shell"><TogetherSince /></div>}
    <FirstMeeting />
    <BeautyTribute />
    <KissEnvelope />
    <Universe />
    <Scrapbook />
    {earlierMemories.length > 0 && <details className="earlier-memories shell">
      <summary>More memories</summary>
      <ol className="memory-timeline">{earlierMemories.map(memory => <li key={memory.title}>
        <figure className="paper-photo">
          {memory.photo && <div className="story-image"><Image src={memory.photo} alt={memory.alt || memory.title} fill sizes="(max-width: 620px) 80vw, 450px" /></div>}
          <figcaption><h3>{memory.title}</h3>{memory.caption && <p>{memory.caption}</p>}</figcaption>
        </figure>
      </li>)}</ol>
    </details>}
    <Wallet />
    <div className="shell letters-chapter"><OpenWhen /></div>
    <PhotoFinale />
  </main>;
}
