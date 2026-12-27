import Image from 'next/image';
import Link from 'next/link';
import { GiftCollection } from './surprises/gift-collection';

export default function BirthdayPage() {
  return (
    <main className="shell">
      <section className="cover" aria-labelledby="birthday-title">
        <div className="cover-copy">
          <p className="eyebrow">A very special day</p>
          <h1 id="birthday-title">Happy birthday,<br /><em>my love.</em></h1>
          <p className="cover-description">Today is all about you. I made this little corner of the internet just for you, filled with tiny surprises and a whole lot of love.</p>
          <Link className="primary" href="#surprises">Unwrap your surprises <span aria-hidden="true">↓</span></Link>
        </div>
      </section>
      <GiftCollection />
      <div className="cover-art" aria-hidden="true">
        <div className="cover-frame">
          <Image src="/birthday-cover.webp" alt="" fill preload sizes="(max-width: 700px) 86vw, (max-width: 1100px) 45vw, 413px" />
        </div>
        <span className="cover-sparkle">✧</span>
        <span className="cover-sparkle lower">✦</span>
        <span className="cover-seal">♡</span>
      </div>
    </main>
  );
}
