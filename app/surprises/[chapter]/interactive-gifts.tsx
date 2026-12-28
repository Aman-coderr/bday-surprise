'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { birthday } from '../../birthday-content';
import { markOpened } from '../../progress';
import { Particles, Sky } from '../../experience/motion';
import { useBirthdaySound } from '../../experience/sound';
import { bouquets } from '../bouquets';

export function LetterReveal() {
  const [opened, setOpened] = useState(false);
  const [typed, setTyped] = useState(0);
  const [instant, setInstant] = useState(false);
  const envelope = useRef<HTMLButtonElement>(null);
  const revealLink = useRef<HTMLAnchorElement>(null);
  const sound = useBirthdaySound();
  const { greeting, paragraphs, signature } = birthday.letter;
  const signatureText = birthday.boyfriend.name ? `${signature} — ${birthday.boyfriend.name}` : signature;
  const full = paragraphs.join('\n');

  useEffect(() => {
    if (!opened || instant || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let position = 0;
    let typing: ReturnType<typeof setInterval> | undefined;
    const delay = setTimeout(() => {
      typing = setInterval(() => {
        position += 2;
        setTyped(position);
        if (position >= full.length) clearInterval(typing);
      }, 31);
    }, 1050);
    return () => { clearTimeout(delay); clearInterval(typing); };
  }, [full.length, instant, opened]);

  const finished = instant || typed >= full.length;
  const visible = full.slice(0, finished ? full.length : typed).split('\n');

  function open() {
    if (opened) return;
    markOpened('letter');
    setInstant(matchMedia('(prefers-reduced-motion: reduce)').matches);
    setOpened(true);
    sound.effect('open');
  }

  return (
    <div className={`chapter-layout letter-scene${opened ? ' letter-open' : ''}`}>
      <button className="chapter-art art-letter letter-stage" type="button" ref={envelope} aria-expanded={opened} aria-controls="letter-reveal" onClick={open} aria-disabled={opened}>
        <span className="chapter-orbit" aria-hidden="true" />
        <span className="love-envelope" aria-hidden="true">
          <span className="love-envelope-back" /><span className="love-envelope-flap" />
          <span className="love-envelope-note"><span>♡</span></span><span className="love-envelope-pocket" /><span className="love-envelope-seal">♥</span>
        </span>
        {opened && <Particles />}
        <span className="letter-instruction">{opened ? 'With all my love ♡' : 'Tap to open your letter'}</span>
      </button>
      <div className="chapter-copy letter-copy">
        <h1>A love letter</h1>
        <div id="letter-reveal">
          {opened && <>
            {!finished && <button className="soft-button" type="button" onClick={() => { setInstant(true); requestAnimationFrame(() => revealLink.current?.focus()); }}>Read the whole letter</button>}
            <div className={`letter-paper letter-unfold handwritten-letter${instant ? ' letter-instant' : ''}`}>
              <h2>{greeting}</h2>
              <div className="sr-only">{paragraphs.map(p => <p key={p}>{p}</p>)}</div>
              <div className="chapter-message typed-lines" aria-hidden="true">
                {paragraphs.map((p, i) => <p key={i}><span>{visible[i]}</span><i>{p}</i></p>)}
              </div>
              {finished && <><p className="hand-signature">{signatureText} <span aria-hidden="true">♥</span></p>
                <Link className="primary" ref={revealLink} href="/#surprises">Sending you a hug ♡ <span aria-hidden="true">→</span></Link>
              </>}
            </div>
          </>}
        </div>
      </div>
    </div>
  );
}

export function FlowerGarden() {
  const [flower, setFlower] = useState<number | null>(null);
  const [step, setStep] = useState(-1);
  const sound = useBirthdaySound();
  const kept = step === bouquets.length;
  const bouquet = bouquets[Math.min(Math.max(0, step), bouquets.length - 1)];
  const bouquetSizes = '(max-width: 580px) 92vw, (max-width: 760px) 540px, (max-width: 1200px) 46vw, 542px';
  const positions = [[12, 56], [27, 37], [43, 51], [57, 26], [73, 43], [87, 57]];
  const colors = ['#ea91ac', '#fff2d2', '#c6a3e0', '#efae95', '#ef9cc0', '#e57794'];

  return <div className="chapter-layout flower-scene">
    <div className="chapter-art garden-art">
      {step < 0 ? <>
        <Sky count={10} />
        <span className="garden-ground" aria-hidden="true" />
        <span className="garden-butterfly" aria-hidden="true">🦋</span>
        {positions.map(([x,y], i) => <div key={i} className="garden-plant" style={{ '--x': `${x}%`, '--y': `${y}%`, '--grow': `${i * 145}ms`, '--flower-color': colors[i] } as CSSProperties}>
          <span className="plant-stem" aria-hidden="true" />
          <button type="button" className="garden-flower" aria-label={`Read love note ${i + 1}`} aria-pressed={flower === i} onClick={() => { setFlower(i); markOpened('flowers'); sound.effect('heart'); }}>
            <span aria-hidden="true">{Array.from({ length: 8 }, (_, petal) => <i key={petal} style={{ rotate: `${petal * 45}deg` }} />)}<b>{i + 1}</b></span>
          </button>
        </div>)}
        <div className="garden-ribbon" aria-hidden="true">♡</div>
      </> : <>
        <Image key={bouquet.image} className="bouquet-photo" src={bouquet.image} alt={bouquet.alt} fill sizes={bouquetSizes} />
        {step + 1 < bouquets.length && <Image key={bouquets[step + 1].image} className="next-bouquet" src={bouquets[step + 1].image} alt="" fill sizes={bouquetSizes} loading="eager" aria-hidden="true" />}
        {kept && <Particles />}
      </>}
    </div>
    <div className="chapter-copy">
      <h1>Flowers for my flower</h1>
      <p className="chapter-message">{birthday.flowers.greeting}</p>
      <div className="garden-note" aria-live="polite">
        {step < 0 ? (flower === null ? 'Pick any bloom to find a little reason I love you.' : <p key={flower}>{birthday.reasons[flower % birthday.reasons.length]}</p>)
          : <p key={step}>{kept ? birthday.flowers.closing : bouquet.message}</p>}
      </div>
      {kept ? <Link className="primary" href="/#surprises">Back to your gifts ♡</Link> : <button className="primary" type="button" onClick={() => { setStep(n => Math.min(n + 1, bouquets.length)); markOpened('flowers'); sound.effect('open'); }}>Keep my flowers ♡</button>}
    </div>
  </div>;
}
