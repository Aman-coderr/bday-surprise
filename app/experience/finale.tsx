'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { birthday } from '../birthday-content';
import { ReplayButton } from './intro';
import { Bears, Particles, Sky } from './motion';
import { useBirthdaySound } from './sound';

export const secretSeenKey = 'birthday-secret-announced';

export function SecretAnnouncement({ unlocked }: { unlocked: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sound = useBirthdaySound();

  useEffect(() => {
    if (!unlocked) return;
    try { if (sessionStorage.getItem(secretSeenKey)) return; } catch {}
    dialog.current?.showModal();
  }, [unlocked]);

  function remember() {
    try { sessionStorage.setItem(secretSeenKey, '1'); } catch {}
  }

  return <dialog className="secret-dialog" ref={dialog} aria-labelledby="secret-announcement" onClose={remember}>
    <Sky count={11} />
    <p id="secret-announcement">{birthday.secretPrompt}</p>
    <Link href="/surprises/finale" className="mystery-heart" aria-label="Open the hidden fifth gift" onClick={() => { remember(); sound.effect('open'); }}>
      <span aria-hidden="true">♥</span>
    </Link>
    <button className="soft-button" type="button" onClick={() => dialog.current?.close()}>Save it for later</button>
  </dialog>;
}

export function SecretGift() {
  const [open, setOpen] = useState(false);
  const sound = useBirthdaySound();
  const recording = birthday.recording;

  return <main className={`cinema finale-scene secret-scene${open ? ' secret-revealed' : ''}`}>
    <Sky count={20} />
    <Link className="finale-back" href="/#surprises">← Your surprises</Link>
    <div className="cinema-content">
      <h1>{open ? 'You are my favorite gift.' : birthday.secretPrompt}</h1>
      <button className="mystery-heart" type="button" aria-label="Open the golden heart" aria-expanded={open} aria-controls="secret-letter" aria-disabled={open} onClick={() => { setOpen(true); sound.effect('celebrate'); }}>
        <span aria-hidden="true">♥</span>
        {open && <Particles kind="fireworks" count={25} />}
      </button>
      <div id="secret-letter">
        {open && <div className="secret-letter">
          {recording?.kind === 'video' && <video src={recording.src} controls playsInline preload="none" aria-label="Personal birthday video">
            {recording.captions && <track kind="captions" label="English" srcLang="en" src={recording.captions} default />}
          </video>}
          {recording?.kind === 'audio' && <>
            <audio src={recording.src} aria-label="Personal birthday voice note" controls preload="none" />
            {recording.transcript && <details><summary>Read the voice note</summary><p>{recording.transcript}</p></details>}
          </>}
          {birthday.finalLetter.map(line => <p key={line}>{line}</p>)}
          <Link className="primary" href="/surprises/always" onClick={() => sound.effect('celebrate')}>One last kiss ♡</Link>
        </div>}
      </div>
    </div>
  </main>;
}

export function GrandFinale() {
  return <main className="cinema finale-scene grand-finale">
    <Sky count={22} />
    <div className="cinema-content particle-anchor">
      <Particles kind="fireworks" count={24} />
      <div className="late-firework"><Particles kind="fireworks" count={18} /></div>
      <p className="eyebrow">Happy birthday, {birthday.girlfriend.nicknames[0]}</p>
      <h1>{birthday.finale[0]}</h1>
      <p className="finale-message">{birthday.finale[1]}</p>
      <div className="final-bears"><Bears pose="hug" warmth={1} /></div>
      <div className="finale-actions"><Link className="soft-button" href="/memories#forever">One more hug? ♡</Link><ReplayButton /></div>
    </div>
  </main>;
}
