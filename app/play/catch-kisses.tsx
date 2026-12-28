'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Particles, Sky } from '../experience/motion';
import { useBirthdaySound } from '../experience/sound';

const targetCount = 13;
const spawnInterval = 710;
const fallDuration = 3550;

export function CatchKisses() {
  const [status, setStatus] = useState<'ready' | 'playing' | 'finished'>('ready');
  const [targets, setTargets] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [sparkle, setSparkle] = useState(0);
  const caught = useRef(new Set<number>());
  const sound = useBirthdaySound();

  useEffect(() => {
    if (status !== 'playing') return;
    let next = 1;
    const expirations: ReturnType<typeof setTimeout>[] = [];
    const expire = (id: number) => expirations.push(setTimeout(() => setTargets(previous => previous.filter(target => target !== id)), fallDuration));
    expire(0);
    const spawn = setInterval(() => {
      if (next >= targetCount) return;
      const id = next++;
      setTargets(ids => [...ids, id]);
      expire(id);
    }, spawnInterval);
    const complete = setTimeout(() => {
      sound.effect('celebrate');
      setStatus('finished');
      setTargets([]);
    }, (targetCount - 1) * spawnInterval + fallDuration + 200);
    return () => {
      clearInterval(spawn);
      clearTimeout(complete);
      expirations.forEach(clearTimeout);
    };
  }, [status]);

  function start() {
    caught.current.clear();
    setScore(0);
    setSparkle(0);
    setTargets([0]);
    setStatus('playing');
    sound.effect('open');
  }

  function catchTarget(id: number) {
    if (status !== 'playing' || caught.current.has(id)) return;
    caught.current.add(id);
    setTargets(ids => ids.filter(target => target !== id));
    setScore(caught.current.size);
    setSparkle(n => n + 1);
    sound.effect('kiss');
  }

  return <section className="catch-game" aria-labelledby="game-title">
    <header><h2 id="game-title">Catch my kisses</h2><p>Tap the falling hearts and kisses before they float away.</p></header>
    <div className="catch-arena particle-anchor" data-status={status}>
      <Sky count={7} />
      <output className="game-score" aria-live="polite">{score} caught</output>
      {status === 'playing' && score >= 3 && <p className="game-cheer" aria-live="polite">{score >= 8 ? 'You’re stealing my heart. ♡' : 'Look at you catching my kisses!'}</p>}
      {sparkle > 0 && status === 'playing' && <Particles key={sparkle} kind="kisses" count={5} />}
      {targets.map(id => <button key={id} type="button" className="falling-kiss" aria-label={id % 3 ? 'Catch a heart' : 'Catch a kiss'}
        style={{ '--lane': `${9 + (id * 29 % 80)}%`, '--still-lane': `${10 + (id % 5) * 20}%`, '--fall-time': `${fallDuration}ms` } as CSSProperties}
        onClick={() => catchTarget(id)}>{id % 3 ? '♥' : '💋'}</button>)}
      {status !== 'playing' && <div className="game-overlay">
        {status === 'finished' && <><Particles kind="party" /><p>{score >= 8 ? 'You caught almost all my kisses!' : 'The ones you missed are still yours. ♡'}</p></>}
        <button className="primary" type="button" onClick={start}>{status === 'ready' ? 'Let the kisses fall' : 'Catch more kisses'}</button>
      </div>}
    </div>
  </section>;
}
