'use client';

import { useEffect, useState } from 'react';
import { birthday } from '../birthday-content';
import { Particles } from '../experience/motion';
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
