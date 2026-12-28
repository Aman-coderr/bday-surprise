'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Bears, Particles } from '../experience/motion';
import { useBirthdaySound } from '../experience/sound';
import { birthday } from '../birthday-content';
import { Photo, PhotoCaption, PhotoViewer } from './photo';
import { photoFor, photos, story } from './photos';
import { NightLights, useInView, useSwipe } from './story-motion';

const firstMeeting = photos.filter(photo => photo.category === 'first-meeting');

function PageControls({ index, total, change, label }: { index: number; total: number; change: (direction: number) => void; label: string }) {
  return <div className="story-controls">
    <button className="soft-button" type="button" aria-label={`Previous ${label}`} disabled={index <= 0} onClick={() => change(-1)}>←</button>
    <span aria-live="polite">{index + 1} / {total}</span>
    <button className="soft-button" type="button" aria-label={`Next ${label}`} disabled={index >= total - 1} onClick={() => change(1)}>→</button>
  </div>;
}

export function FirstMeeting() {
  const [index, setIndex] = useState(0);
  const scene = useInView<HTMLElement>();
  const sound = useBirthdaySound();
  function go(next: number) {
    if (next < 0 || next >= firstMeeting.length || next === index) return;
    setIndex(next);
    sound.effect('open');
  }
  const swipe = useSwipe(direction => go(index + direction));
  const photo = firstMeeting[index];
  if (!photo) return null;

  return <section className="first-meeting story-section" id="first-meeting" ref={scene} aria-labelledby="first-title">
    <div className="chapter-heading">
      <p className="chapter-kicker">Our first meeting</p>
      <h2 id="first-title">The day my life got <em>a little more beautiful.</em></h2>
    </div>
    <div className="meeting-stage" {...swipe}>
      <figure className="developing-frame paper-photo" key={photo.id}>
        <PhotoViewer photo={photo} />
        <PhotoCaption photo={photo} />
      </figure>
      <div className="meeting-reel">
        <div className="film-strip" aria-label="First meeting frames">
          {firstMeeting.map((frame, i) => <button key={frame.id} type="button" aria-label={frame.title} aria-pressed={i === index} onClick={() => go(i)}>
            {i <= index ? <Photo photo={frame} sizes="95px" /> : <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
          </button>)}
        </div>
        <div className="meeting-note" aria-live="polite" key={photo.id}>
          {photo.message && <p className="handwriting">{photo.message}</p>}
        </div>
        <PageControls index={index} total={firstMeeting.length} change={direction => go(index + direction)} label="frame" />
      </div>
    </div>
  </section>;
}

function Sprig({ className }: { className: string }) {
  return <div className={`sprig ${className}`} aria-hidden="true">
    <i className="sprig-stem" />
    {[0, 1, 2, 3].map(i => <i className="sprig-leaf" key={i} style={{ '--leaf': i } as CSSProperties} />)}
    {[0, 1, 2].map(i => <span className="sprig-flower" key={i} style={{ '--flower': i } as CSSProperties}>
      {[0, 1, 2, 3, 4].map(petal => <i key={petal} style={{ '--angle': `${petal * 72}deg` } as CSSProperties} />)}
      <b />
    </span>)}
  </div>;
}

function Petals() {
  return <div className="portrait-petals" aria-hidden="true">{Array.from({ length: 7 }, (_, i) =>
    <i key={i} style={{ '--petal-x': `${i * 14 + 4}%`, '--petal-time': `${12 + i % 3 * 3}s`, '--petal-delay': `${-i * 2.3}s` } as CSSProperties} />)}
  </div>;
}

export function BeautyTribute() {
  const scene = useInView<HTMLElement>();
  const photo = photos.find(item => item.category === 'portrait');
  if (!photo) return null;
  return <section className="portrait-scene story-section" ref={scene} id="portrait" aria-labelledby="portrait-title">
    <NightLights count={19} />
    <Petals />
    <span className="portrait-butterfly" aria-hidden="true"><i /><i /><b /></span>
    <div className="portrait-stage">
      <span className="portrait-note handwriting">{story.compliments[0]}</span>
      <figure className="portrait-frame">
        <div className="portrait-mat"><PhotoViewer photo={photo} sizes="(max-width: 640px) 66vw, 360px" /></div>
        <Sprig className="sprig-top" /><Sprig className="sprig-bottom" />
      </figure>
      <span className="portrait-note handwriting">{story.compliments[1]}</span>
    </div>
    <h2 id="portrait-title">Through my eyes</h2>
    <p className="portrait-quote">{story.beauty}</p>
  </section>;
}

export function KissEnvelope() {
  const [open, setOpen] = useState(false);
  const sound = useBirthdaySound();
  const photo = photos.find(item => item.category === 'kiss');
  if (!photo) return null;
  return <section className="kiss-chapter story-section" id="kiss" aria-labelledby="kiss-title">
    <div className="chapter-heading">
      <p className="chapter-kicker">Sealed with a kiss</p>
      <h2 id="kiss-title">{story.kissWarning}</h2>
    </div>
    <div className={`kiss-stage${open ? ' kiss-open' : ''}`}>
      <div className="kiss-envelope">
        <div className="kiss-pocket-back" aria-hidden="true" />
        <div className="kiss-flap" aria-hidden="true" />
        <div id="kiss-print" className="kiss-print">
          {open && <figure className="paper-photo"><PhotoViewer photo={photo} sizes="(max-width: 480px) 62vw, 280px" /><figcaption>{story.kiss}</figcaption></figure>}
        </div>
        <div className="kiss-pocket" aria-hidden="true" />
        <button type="button" className="kiss-seal" aria-label={open ? 'Seal the kiss envelope' : 'Break the wax seal'} aria-expanded={open} aria-controls="kiss-print" onClick={() => {
          setOpen(!open);
          sound.effect(open ? 'open' : 'kiss');
        }}><span aria-hidden="true">♥</span></button>
        {open && <Particles kind="hearts" count={12} />}
      </div>
    </div>
    <p className="handwriting kiss-instruction">{open ? 'Just between us. ♡' : 'Tap the wax seal'}</p>
  </section>;
}

const starPositions = [[50, 27], [33, 13], [13, 22], [14, 49], [32, 69], [50, 88], [69, 69], [86, 48], [87, 22]];
const starKey = 'birthday-stars-v1';

function readStars(): string[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(starKey) ?? '[]');
    if (Array.isArray(raw)) return photos.filter(photo => raw.includes(photo.id)).map(photo => photo.id);
  } catch {}
  return [];
}

export function Universe() {
  const [selected, setSelected] = useState<number | null>(null);
  const [visited, setVisited] = useState<string[]>([]);
  const [letter, setLetter] = useState(false);
  const sound = useBirthdaySound();

  useEffect(() => {
    setVisited(readStars());
    function sync(event: StorageEvent) { if (event.key === starKey || event.key === null) setVisited(readStars()); }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const current = selected === null ? undefined : photos[selected];
  const done = photos.every(photo => visited.includes(photo.id));

  function discover(index: number) {
    const photo = photos[index];
    const next = [...new Set([...visited, ...readStars(), photo.id])];
    setSelected(index);
    setVisited(next);
    try { localStorage.setItem(starKey, JSON.stringify(next)); } catch {}
    sound.effect(next.length === photos.length && visited.length < next.length ? 'celebrate' : 'heart');
  }

  // The tenth point is the top-right curve of the heart, between its ninth star and the centre.
  const points = [...starPositions, [68, 13], starPositions[0]].map(([x, y]) => `${x},${y}`).join(' ');
  return <section className="star-chapter story-section night-paper" id="universe" aria-labelledby="stars-title">
    <NightLights count={44} />
    <div className="chapter-heading">
      <h2 id="stars-title">Our little universe</h2>
      <p>Tap each star to discover its memory.</p>
    </div>
    <div className="stargazing">
      <div className="heart-map">
        {done && <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={points} pathLength="1" /></svg>}
        {photos.map((photo, index) => <button type="button" className="memory-star" key={photo.id}
          aria-label={`Star ${index + 1}, ${visited.includes(photo.id) ? 'discovered' : 'undiscovered'}`}
          aria-pressed={selected === index} data-found={visited.includes(photo.id)}
          style={{ '--x': `${starPositions[index][0]}%`, '--y': `${starPositions[index][1]}%`, '--wait': `${index * -.41}s` } as CSSProperties}
          onClick={() => discover(index)}>✦</button>)}
      </div>
      <div className="star-discovery">
        {current ? <figure className="star-print paper-photo" key={current.id}>
          <PhotoViewer photo={current} sizes="(max-width: 680px) 72vw, 280px" />
          <PhotoCaption photo={current} />
        </figure> : <div className="star-waiting" aria-hidden="true">✧</div>}
        <div className="star-discovery-note" aria-live="polite">
          {current && <p>{current.message || current.caption || birthday.reasons[(selected ?? 0) % birthday.reasons.length]}</p>}
        </div>
      </div>
    </div>
    <p className="stars-count" role="status">{visited.length} / {photos.length} memories discovered</p>
    {done && <div className="constellation-reveal">
      <p className="handwriting">{story.universe}</p>
      <button className="soft-button" type="button" aria-expanded={letter} aria-controls="star-letter" onClick={() => { setLetter(!letter); sound.effect('open'); }}>{letter ? 'Fold away the letter' : 'Open the letter in the stars'}</button>
      <div id="star-letter">{letter && <p className="star-letter handwriting">{story.unlockedLetter}</p>}</div>
    </div>}
  </section>;
}

const photosPerSpread = 2;
const spreads = Math.ceil(photos.length / photosPerSpread);

export function Scrapbook() {
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState(1);
  const sound = useBirthdaySound();
  function move(direction: number) {
    const next = page + direction;
    if (next < 0 || next >= spreads) return;
    setTurn(direction);
    setPage(next);
    sound.effect('open');
  }
  const swipe = useSwipe(move);
  return <section className="scrapbook story-section" id="scrapbook" aria-labelledby="scrapbook-title">
    <div className="chapter-heading"><h2 id="scrapbook-title">The things we keep</h2><p>Swipe or turn a page. Some photographs have a note tucked underneath.</p></div>
    <div className="book-binding" {...swipe}>
      <div key={page} className="book-spread" style={{ '--turn': turn } as CSSProperties}>
        {photos.slice(page * photosPerSpread, (page + 1) * photosPerSpread).map((photo, index) => <div className="book-leaf" key={photo.id}>
          <figure className="paper-photo scrapbook-print">
            <PhotoViewer photo={photo} sizes="(max-width: 560px) 73vw, 330px" />
            <PhotoCaption photo={photo} />
          </figure>
          {photo.hiddenNote && <details className="under-photo">
            <summary>Lift the note <span aria-hidden="true">↳</span></summary><p className="handwriting">{photo.hiddenNote}</p>
          </details>}
          {photo.message && <p className="scrap-message handwriting">{photo.message}</p>}
          {index === 0 ? <Sprig className="scrap-flower" /> : <span className="book-doodle" aria-hidden="true">↶ ♡</span>}
        </div>)}
        {page * photosPerSpread + 1 >= photos.length && <div className="book-leaf book-end" aria-hidden="true"><span>♡</span></div>}
      </div>
    </div>
    <PageControls index={page} total={spreads} change={move} label="scrapbook spread" />
  </section>;
}

export function Wallet() {
  const [open, setOpen] = useState(false);
  const sound = useBirthdaySound();
  const photo = photoFor(story.walletPhoto);
  if (!photo) return null;
  return <section className="wallet-chapter story-section" id="wallet" aria-labelledby="wallet-title">
    <div className="chapter-heading"><h2 id="wallet-title">A pocket-sized keepsake</h2></div>
    <div className={`wallet-stage${open ? ' wallet-open' : ''}`}>
      <div className="wallet-back" aria-hidden="true" /><div className="wallet-lid" aria-hidden="true" />
      <div className="wallet-print" id="wallet-print">{open && <figure className="paper-photo"><PhotoViewer photo={photo} sizes="240px" /><PhotoCaption photo={photo} /></figure>}</div>
      <div className="wallet-pocket" aria-hidden="true" />
      <button className="wallet-clasp" type="button" aria-controls="wallet-print" aria-expanded={open} aria-label={open ? 'Close the wallet' : 'Open the wallet'} onClick={() => {
        setOpen(!open);
        sound.effect('open');
      }}>♥</button>
    </div>
    <p className="handwriting" aria-live="polite">{open ? story.wallet : 'Tap the clasp'}</p>
  </section>;
}

const collagePositions = [[27, 19], [73, 19], [17, 43], [39, 38], [61, 38], [83, 43], [34, 64], [66, 64], [50, 83]];

export function PhotoFinale() {
  const scene = useInView<HTMLElement>();
  const hug = useRef<HTMLDialogElement>(null);
  const hugButton = useRef<HTMLButtonElement>(null);
  const [hugging, setHugging] = useState(false);
  const sound = useBirthdaySound();
  return <section className="photo-finale story-section" ref={scene} id="forever" aria-labelledby="photo-finale-title">
    <NightLights count={23} />
    <Petals />
    <div className="chapter-heading"><h2 id="photo-finale-title">Here’s to all the moments still to come.</h2></div>
    <div className="heart-collage" role="group" aria-label="Nine photos arranged in a heart">
      {photos.map((photo, i) => {
        const [x, y] = collagePositions[i];
        return <div className="collage-print" key={photo.id} style={{ '--x': `${x}%`, '--y': `${y}%`, '--wait': `${i * 105}ms`, '--tilt': `${(i % 3 - 1) * 8}deg` } as CSSProperties}>
          <Photo photo={photo} sizes="(max-width: 550px) 20vw, 130px" />
        </div>;
      })}
    </div>
    <p className="final-photo-message">{story.finale}</p>
    <button className="primary" ref={hugButton} type="button" onClick={() => {
      hug.current?.showModal();
      setHugging(true);
      sound.effect('celebrate');
    }}>One more hug? <span aria-hidden="true">♡</span></button>
    <dialog ref={hug} className="hug-cinema" aria-labelledby="hug-cinema-title" onClose={() => {
      setHugging(false);
      hugButton.current?.focus({ preventScroll: true });
    }}>
      {hugging && <div className="hug-cinema-inner">
        <NightLights count={24} />
        <div className="hug-arrival particle-anchor"><Bears pose="hug" warmth={1} /><Particles count={20} /></div>
        <h2 id="hug-cinema-title">{birthday.arcade.hug}</h2>
        <button className="soft-button" type="button" autoFocus onClick={() => hug.current?.close()}>Back to our story</button>
      </div>}
    </dialog>
  </section>;
}
