import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { birthday } from '../birthday-content';
import { Sky } from '../experience/motion';
import { OpenWhen, TogetherSince, Universe } from './memory-interactions';

export const metadata: Metadata = { title: 'Our memories' };

export default function MemoriesPage() {
  return <main className="shell story-page">
    <Link className="back-link" href="/">← Back to the birthday</Link>
    <header className="story-heading"><Sky /><h1>Our <em>memories.</em></h1><p>The little things I want to keep forever.</p></header>
    <TogetherSince />
    <section className="memory-section" aria-labelledby="timeline-title">
      <h2 id="timeline-title">Our story, frame by frame</h2>
      <ol className="memory-timeline">
        {birthday.memories.map((memory, index) => <li key={memory.title}>
          <span className="memory-heart" aria-hidden="true">♥</span>
          <figure className="polaroid">
            <div className="polaroid-photo">
              {memory.photo ? <Image src={memory.photo} alt={memory.alt} fill sizes="(max-width: 500px) calc(92vw - 68px), (max-width: 620px) 372px, (max-width: 920px) 42vw, 370px" /> : <div className="photo-placeholder"><span aria-hidden="true">{['♡','☾','✧'][index % 3]}</span><small>Photo to be added</small></div>}
            </div>
            <figcaption><h3>{memory.title}</h3><p className={memory.caption ? undefined : 'unfilled'}>{memory.caption || 'Caption to be added.'}</p></figcaption>
          </figure>
        </li>)}
      </ol>
    </section>
    <Universe />
    <OpenWhen />
  </main>;
}
