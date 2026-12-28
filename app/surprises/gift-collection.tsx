'use client';

import Link from 'next/link';
import Image from 'next/image';
import { GiftArt } from '../gift-art';
import { gifts } from '../gifts';
import { useOpenedGifts } from '../progress';
import { SecretAnnouncement } from '../experience/finale';
import { useIntroActive } from '../experience/intro';
import { useBirthdaySound } from '../experience/sound';
import { Particles } from '../experience/motion';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { bouquets } from './bouquets';

export function GiftCollection() {
  const opened = useOpenedGifts();
  const allOpened = opened.length === gifts.length;
  const sound = useBirthdaySound();
  const introActive = useIntroActive();
  const [tapped, setTapped] = useState<string | null>(null);
  const router = useRouter();
  const navigation = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (navigation.current) clearTimeout(navigation.current); }, []);


  return (
    <section className="collection" id="surprises" aria-labelledby="surprises-title">
      <div className="collection-heading">
        <div>
          <h2 id="surprises-title">Little gifts, <em>big love.</em></h2>
          <p>Pick any gift to open it. There’s something special inside each one.</p>
        </div>
        <div className="progress" role="status">
          <span>{opened.length} of {gifts.length} gifts opened</span>
          <div className="progress-track" aria-hidden="true">
            <div style={{ width: `${opened.length / gifts.length * 100}%` }} />
          </div>
        </div>
      </div>
      <div className="gift-list">
        {gifts.map(gift => {
          const isOpened = opened.includes(gift.id);
          return (
            <Link className="gift-card particle-anchor" href={`/surprises/${gift.id}`} key={gift.id} onNavigate={event => {
              sound.effect('open');
              if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
              event.preventDefault();
              if (navigation.current) clearTimeout(navigation.current);
              setTapped(gift.id);
              navigation.current = setTimeout(() => router.push(`/surprises/${gift.id}`), 235);
            }}>
              {tapped === gift.id && <Particles count={8} />}
              <div className={`card-art art-${gift.id}`} aria-hidden="true">
                {gift.id === 'flowers' ? (
                  <Image src={bouquets[0].image} alt="" fill sizes="(max-width: 760px) 34vw, (max-width: 980px) 30vw, 282px" />
                ) : <><span className="little-sparkle">{gift.symbol}</span><GiftArt gift={gift.id} /></>}
              </div>
              <div className="card-copy">
                <h3>{gift.title}</h3>
                <p>{gift.description}</p>
                <span className="card-action">{isOpened ? 'Opened · View again' : 'Open gift'} <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          );
        })}
      </div>
      {allOpened && <aside className="finale-banner">
        <span className="finale-seal" aria-hidden="true">♡</span>
        <div>
          <h2>One last little thing…</h2>
          <p>A hidden gift, just for you.</p>
        </div>
        <Link className="primary" href="/surprises/finale">Open final surprise <span aria-hidden="true">→</span></Link>
      </aside>}
      <SecretAnnouncement unlocked={allOpened && !introActive} />
    </section>
  );
}
