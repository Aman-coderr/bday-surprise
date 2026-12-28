'use client';

import { useEffect, useRef, useState } from 'react';
import { birthday } from '../birthday-content';
import { Bears, Particles } from '../experience/motion';
import { useBirthdaySound } from '../experience/sound';

function LoveMeter() {
  const [taps, setTaps] = useState(0);
  const sound = useBirthdaySound();
  const unlimited = taps >= 9;
  const percentage = taps * 20;
  return <section className="arcade-piece meter-piece" aria-labelledby="meter-title">
    <div className="arcade-copy"><h2 id="meter-title">Love meter</h2>
      <p aria-live="polite">{unlimited ? birthday.arcade.overflow : 'How much do I love you? Tap the heart and find out.'}</p>
    </div>
    <div className="meter-controls particle-anchor">
      <button type="button" className="big-heart-button" aria-label="Increase love" onClick={() => { setTaps(n => n + 1); sound.effect(taps >= 8 ? 'celebrate' : 'heart'); }}>♥</button>
      {taps > 0 && <Particles key={taps} count={unlimited ? 26 : 8} kind={unlimited ? 'fireworks' : 'hearts'} />}
      <output aria-live="polite">{unlimited ? '∞' : `${percentage}%`}</output>
      <div className="progress-track" aria-hidden="true"><div style={{ width: `${Math.min(100, percentage)}%` }} /></div>
    </div>
  </section>;
}

function ForeverPerson() {
  const [answer, setAnswer] = useState<'yes' | 'maybe' | null>(null);
  const [tease, setTease] = useState(0);
  const sound = useBirthdaySound();
  const replies = birthday.arcade.foreverReplies;
  return <section className="arcade-piece forever-piece" aria-labelledby="forever-title">
    <div className="mascot-stage particle-anchor"><Bears pose={answer === 'yes' ? 'hug' : 'wave'} />{answer === 'yes' && <Particles kind="party" count={23} />}</div>
    <div className="arcade-copy"><h2 id="forever-title">{birthday.arcade.foreverQuestion}</h2>
      <p aria-live="polite">{answer === 'yes' ? birthday.arcade.foreverYes : answer === 'maybe' ? replies[(tease - 1) % replies.length] : 'My heart already has its answer.'}</p>
      <div className="action-row">
        <button type="button" className="primary" onClick={() => { setAnswer('yes'); sound.effect('celebrate'); }}>Yes, always ♡</button>
        {answer !== 'yes' && <button type="button" className="soft-button" onClick={() => { setAnswer('maybe'); setTease(n => n + 1); sound.effect('heart'); }}>Give me a second</button>}
      </div>
    </div>
  </section>;
}

function VirtualHug() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const frame = useRef<number | null>(null);
  const holding = useRef(false);
  const finished = useRef(false);
  const sound = useBirthdaySound();

  function stop() {
    holding.current = false;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    if (!finished.current) setProgress(0);
  }

  useEffect(() => {
    window.addEventListener('blur', stop);
    return () => {
      window.removeEventListener('blur', stop);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  function start() {
    if (holding.current || finished.current) return;
    holding.current = true;
    const started = performance.now();
    let shown = -1;
    function step(now: number) {
      if (!holding.current) return;
      const next = Math.min(100, Math.floor((now - started) / 50));
      if (next !== shown) { shown = next; setProgress(next); }
      if (next >= 100) {
        holding.current = false;
        frame.current = null;
        finished.current = true;
        setDone(true);
        sound.effect('celebrate');
      } else frame.current = requestAnimationFrame(step);
    }
    frame.current = requestAnimationFrame(step);
  }

  return <section className="arcade-piece hug-piece" aria-labelledby="hug-title">
    <div className="mascot-stage hug-stage particle-anchor" style={{ boxShadow: `inset 0 0 90px rgb(247 162 177 / ${progress / 125})` }}>
      <Bears pose={done ? 'hug' : 'hold'} warmth={progress / 100} />{done && <Particles />}
    </div>
    <div className="arcade-copy"><h2 id="hug-title">A virtual hug</h2>
      <p aria-live="polite">{done ? birthday.arcade.hug : 'Hold the heart for five seconds. I’ll meet you in the middle.'}</p>
      <div className="action-row">
        <button type="button" className="hold-heart" aria-label="Hold for five seconds to hug" aria-disabled={done}
          onPointerDown={event => { if (event.button !== 0 || done) return; event.currentTarget.setPointerCapture(event.pointerId); start(); }}
          onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}
          onContextMenu={event => event.preventDefault()}
          onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); start(); } }}
          onKeyUp={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); stop(); } }} onBlur={stop}>
          <svg aria-hidden="true" viewBox="0 0 60 52">
            <path d="M30 48C27 43 2 28 2 15 2 1 20-3 30 10 40-3 58 1 58 15 58 28 33 43 30 48Z" fill="#f4d5df" stroke="#93415f" strokeWidth="2" />
            <path d="M30 48C27 43 2 28 2 15 2 1 20-3 30 10 40-3 58 1 58 15 58 28 33 43 30 48Z" pathLength="100" strokeDasharray={`${progress} 100`} fill="none" stroke="#96395a" strokeWidth="4" />
          </svg>
          <span>{done ? '♥' : `${progress}%`}</span>
        </button>
        {done && <button className="soft-button" type="button" onClick={() => { finished.current = false; setDone(false); setProgress(0); }}>Another hug</button>}
      </div>
    </div>
  </section>;
}

function Kisses() {
  const [count, setCount] = useState(0);
  const sound = useBirthdaySound();
  const line = birthday.arcade.kissMilestones.find(milestone => count >= milestone.count)?.message ?? 'A little kiss for every time I think of you.';
  return <section className="arcade-piece kiss-piece" aria-labelledby="kiss-title">
    <div className="mascot-stage particle-anchor"><Bears pose={count ? 'kiss' : 'wave'} />{count > 0 && <Particles key={count} kind="kisses" count={11} />}</div>
    <div className="arcade-copy"><h2 id="kiss-title">Send kisses</h2><p aria-live="polite">{line}</p>
      <button type="button" className="primary" onClick={() => { setCount(n => n + 1); sound.effect('kiss'); }}>Send a kiss ♡</button>
      <output aria-live="polite">{count} {count === 1 ? 'kiss' : 'kisses'}</output>
    </div>
  </section>;
}

function Reasons() {
  const [index, setIndex] = useState(-1);
  const sound = useBirthdaySound();
  return <section className="arcade-piece reason-piece" aria-labelledby="reasons-title">
    <div className="arcade-copy"><h2 id="reasons-title">Reasons why I love you</h2>
      <div className="reason-slip" aria-live="polite"><p key={index}>{birthday.reasons[index] || 'Tap the heart for a little reminder.'}</p></div>
    </div>
    <div className="meter-controls particle-anchor"><button type="button" className="big-heart-button" onClick={() => { setIndex(i => (i + 1) % birthday.reasons.length); sound.effect('heart'); }} aria-label="Reveal a reason">♥</button>
      {index >= 0 && <Particles key={index} count={8} />}
    </div>
  </section>;
}

export function Arcade() {
  return <div className="arcade-list"><LoveMeter /><ForeverPerson /><VirtualHug /><Kisses /><Reasons /></div>;
}
