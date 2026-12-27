'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { birthday } from '../birthday-content';
import { Particles, Sky } from '../experience/motion';
import { useBirthdaySound } from '../experience/sound';
import { relationshipDuration } from './duration';

const labels = ['years', 'months', 'days', 'hours', 'minutes', 'seconds'] as const;

export function TogetherSince() {
  const [duration, setDuration] = useState<ReturnType<typeof relationshipDuration>>(null);
  useEffect(() => {
    if (!birthday.relationshipStart) return;
    function tick() { setDuration(relationshipDuration(birthday.relationshipStart, new Date())); }
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return <section className="together-section" aria-labelledby="together-title">
    <h2 id="together-title">Together since</h2>
    {duration ? <dl className="together-clock" aria-label="Relationship duration">
      {labels.map(label => <div key={label}><dt>{label}</dt><dd>{String(duration[label]).padStart(2, '0')}</dd></div>)}
    </dl> : <p className="unfilled">{birthday.relationshipStart ? 'Waiting for our story to begin.' : 'Relationship start date to be added.'}</p>}
  </section>;
}

const stars = [
  [14, 58], [31, 32], [47, 47], [59, 20], [76, 40], [89, 22],
];

export function Universe() {
  const [selected, setSelected] = useState<number | null>(null);
  const sound = useBirthdaySound();
  const memory = selected === null ? null : birthday.memories[selected];
  const note = memory?.caption || (selected === null ? '' : birthday.reasons[selected % birthday.reasons.length]);
  return <section className="universe" aria-labelledby="universe-title">
    <Sky count={15} />
    <h2 id="universe-title">Our little universe</h2>
    <p>Touch a star and make it ours.</p>
    <div className="star-map">
      <svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={stars.map(([x,y]) => `${x},${y * .8}`).join(' ')} pathLength="1" fill="none" stroke="#f7bfdc" strokeWidth=".32" strokeDasharray="1" />
      </svg>
      {stars.map(([x,y], index) => <button key={index} className="universe-star" type="button" aria-label={`Open star ${index + 1}`} aria-pressed={selected === index}
        style={{ left: `${x}%`, top: `${y}%`, '--star-delay': `${index * -.52}s` } as CSSProperties}
        onClick={() => { setSelected(index); sound.effect('heart'); }}>✦</button>)}
    </div>
    <div className="star-message" aria-live="polite">{note && <p key={selected}>{note}</p>}</div>
  </section>;
}

export function OpenWhen() {
  const [open, setOpen] = useState<number | null>(null);
  const sound = useBirthdaySound();
  return <section className="open-when" aria-labelledby="open-when-title">
    <h2 id="open-when-title">Letters for later</h2>
    <ul>
      {birthday.openWhen.map(({ title, message }, index) => <li key={title} className={`when-letter when-${index}`}>
        <button type="button" aria-expanded={open === index} aria-controls={`when-${index}`} onClick={() => {
          if (open !== index) sound.effect('open');
          setOpen(open === index ? null : index);
        }}>
          <span className="mini-envelope" aria-hidden="true"><i>♥</i></span>{title}<span className="when-arrow" aria-hidden="true">{open === index ? '−' : '+'}</span>
        </button>
        <div id={`when-${index}`} className="when-panel">
          {open === index && <div className="when-paper particle-anchor"><Particles count={7} /><p>{message}</p></div>}
        </div>
      </li>)}
    </ul>
  </section>;
}
