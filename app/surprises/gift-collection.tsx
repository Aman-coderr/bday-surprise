'use client';

import Link from 'next/link';
import Image from 'next/image';
import { GiftArt } from '../gift-art';
import { gifts } from '../gifts';
import { useOpenedGifts } from '../progress';
import { bouquets } from './bouquets';

export function GiftCollection() {
  const opened = useOpenedGifts();
  const allOpened = opened.length === gifts.length;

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
            <Link className="gift-card" href={`/surprises/${gift.id}`} key={gift.id}>
              <div className={`card-art art-${gift.id}`} aria-hidden="true">
                {gift.id === 'flowers' ? (
                  <Image src={bouquets[0].image} alt="" fill sizes="(max-width: 540px) 36vw, 275px" />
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
      <aside className="finale-banner">
        <span className="finale-seal" aria-hidden="true">♡</span>
        <div>
          <h2>One last little thing…</h2>
          <p>{allOpened ? 'All your gifts are open. This one is especially for you.' : 'Open all four gifts to unlock your final surprise.'}</p>
        </div>
        {allOpened && <Link className="primary" href="/surprises/finale">Open final surprise <span aria-hidden="true">→</span></Link>}
      </aside>
    </section>
  );
}
