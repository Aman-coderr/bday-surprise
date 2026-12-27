'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import { bouquets } from '../bouquets';

const hearts = ['♡', '♥', '♡', '♥', '♡', '♡', '♥'];

export function LetterReveal({ title, message, action }: { title: string; message: ReactNode; action: string }) {
  const [opened, setOpened] = useState(false);
  const envelope = useRef<HTMLButtonElement>(null);
  const letterHeading = useRef<HTMLHeadingElement>(null);

  return (
    <div className={`chapter-layout letter-scene${opened ? ' letter-open' : ''}`}>
      <button
        className="chapter-art art-letter letter-stage"
        type="button"
        ref={envelope}
        aria-expanded={opened}
        aria-controls="letter-reveal"
        onClick={() => setOpened(true)}
        aria-disabled={opened}
      >
        <span className="chapter-orbit" aria-hidden="true" />
        <span className="love-envelope" aria-hidden="true">
          <span className="love-envelope-back" />
          <span className="love-envelope-flap" />
          <span className="love-envelope-note"><span>♡</span></span>
          <span className="love-envelope-pocket" />
          <span className="love-envelope-seal">♥</span>
        </span>
        {opened && (
          <span className="letter-hearts" aria-hidden="true">
            {hearts.map((heart, index) => <span key={index}>{heart}</span>)}
          </span>
        )}
        <span className="letter-instruction">{opened ? 'With all my love ♡' : 'Tap to open your letter'}</span>
      </button>
      <div className="chapter-copy letter-copy">
        <h1>A love letter</h1>
        <div id="letter-reveal">
          {opened && (
            <div className="letter-paper letter-unfold" onAnimationEnd={event => {
              if (event.target === event.currentTarget && document.activeElement === envelope.current) {
                letterHeading.current?.focus();
              }
            }}>
              <h2 ref={letterHeading} tabIndex={-1}>{title}</h2>
              <div className="chapter-message letter-lines">{message}</div>
              <Link className="primary letter-send" href="/#surprises">{action} <span aria-hidden="true">→</span></Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function FlowerShuffle({ title, message, action }: { title: string; message: ReactNode; action: string }) {
  const [step, setStep] = useState(0);
  const kept = step === bouquets.length;
  const bouquet = bouquets[Math.min(step, bouquets.length - 1)];
  const nextBouquet = bouquets[step + 1];

  return (
    <div className="chapter-layout flower-scene">
      <div className="chapter-art bouquet-frame">
        <Image key={bouquet.image} className="bouquet-photo" src={bouquet.image} alt={bouquet.alt} fill sizes="(max-width: 700px) 94vw, 530px" />
        {nextBouquet && <Image key={nextBouquet.image} className="next-bouquet" src={nextBouquet.image} alt="" fill sizes="(max-width: 700px) 94vw, 530px" loading="eager" aria-hidden="true" />}
        {kept && <span className="bouquet-seal" aria-hidden="true">♡</span>}
      </div>
      <div className="chapter-copy">
        <h1>{title}</h1>
        <div className="chapter-message bouquet-message" aria-live="polite">
          {kept ? message : <p key={step}>{bouquet.message}</p>}
        </div>
        {kept ? (
          <Link className="primary" href="/#surprises" ref={node => {
            if (node && document.activeElement === document.body) node.focus({ preventScroll: true });
          }}>Back to your gifts <span aria-hidden="true">→</span></Link>
        ) : (
          <button className="primary" type="button" onClick={() => setStep(current => Math.min(current + 1, bouquets.length))}>{action}</button>
        )}
      </div>
    </div>
  );
}
