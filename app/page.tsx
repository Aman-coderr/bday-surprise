import Image from 'next/image';
import Link from 'next/link';
import { birthday } from './birthday-content';
import { CinematicIntro, LoveNote } from './experience/intro';
import { Bears, Sky } from './experience/motion';
import { GiftCollection } from './surprises/gift-collection';

export default function BirthdayPage() {
  return (
    <CinematicIntro>
      <main className="shell home-story">
        <section className="cover" aria-labelledby="birthday-title">
          <Sky />
          <div className="cover-copy">
            <p className="eyebrow">A very special day</p>
            <h1 id="birthday-title">{birthday.heading}<br /><em>{birthday.girlfriend.name || birthday.girlfriend.nicknames[0]}.</em></h1>
            <p className="cover-description">{birthday.welcome}</p>
            <Link className="primary" href="#surprises">Unwrap your surprises <span aria-hidden="true">↓</span></Link>
            <LoveNote />
          </div>
          <div className="cover-art" aria-hidden="true">
            <div className="cover-frame">
              <Image src="/birthday-cover.webp" alt="" fill preload sizes="(max-width: 450px) 80vw, (max-width: 760px) 365px, (max-width: 1050px) 42vw, 413px" />
            </div>
            <span className="cover-sparkle">✧</span><span className="cover-sparkle lower">✦</span>
            <span className="cover-seal">♡</span>
          </div>
        </section>
        <GiftCollection />
        <section className="story-links" aria-label="More of our story">
          <Bears pose="wave" />
          <div>
            <h2>There’s a little more of us here.</h2>
            <div className="action-row">
              <Link className="soft-button" href="/play" prefetch={false}>A little love arcade <span aria-hidden="true">↗</span></Link>
              <Link className="soft-button" href="/memories" prefetch={false}>Our memories <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>
      </main>
    </CinematicIntro>
  );
}
