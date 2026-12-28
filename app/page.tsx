import Image from 'next/image';
import Link from 'next/link';
import { birthday } from './birthday-content';
import { CinematicIntro, LoveNote } from './experience/intro';
import { GiftCollection } from './surprises/gift-collection';
import { photoFor, story } from './memories/photos';

export default function BirthdayPage() {
  const cover = photoFor(story.coverPhoto);
  return (
    <CinematicIntro>
      <main className="shell home-story">
        <section className="cover" aria-labelledby="birthday-title">
          <div className="cover-copy">
            <p className="eyebrow">A birthday letter for you</p>
            <h1 id="birthday-title">{birthday.heading}<br /><em>{birthday.girlfriend.name || birthday.girlfriend.nicknames[0]}.</em></h1>
            <p className="cover-description">{birthday.welcome}</p>
            <div className="action-row">
              <Link className="primary" href="#surprises">Unwrap your surprises <span aria-hidden="true">↓</span></Link>
              <Link className="cover-story-link" href="/memories" prefetch={false}>Read our story <span aria-hidden="true">↗</span></Link>
            </div>
            <LoveNote />
          </div>
          <figure className={`cover-art${cover?.path ? ' cover-personal' : ''}`}>
            <div className="cover-frame">
              <Image src={cover?.path || '/birthday-cover.webp'} alt={cover?.path ? cover.alt || cover.title : ''} fill preload sizes="(max-width: 550px) 80vw, (max-width: 760px) 365px, (max-width: 1050px) 42vw, 430px" />
            </div>
            <span className="cover-sparkle" aria-hidden="true">✧</span>
            <span className="cover-seal" aria-hidden="true">♡</span>
            <figcaption className="handwriting">{cover?.caption || 'For my favorite person'}</figcaption>
          </figure>
        </section>
        <GiftCollection />
        <section className="story-links home-next" aria-labelledby="home-next-title">
          <div>
            <h2 id="home-next-title">There’s a little more of us here.</h2>
            <div className="action-row">
              <Link className="soft-button" href="/memories" prefetch={false}>Our memories <span aria-hidden="true">↗</span></Link>
              <Link className="soft-button" href="/play" prefetch={false}>A little love arcade <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <span className="home-postmark" aria-hidden="true">♡</span>
        </section>
      </main>
    </CinematicIntro>
  );
}
