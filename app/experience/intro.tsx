'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { birthday } from '../birthday-content';
import { resetProgress } from '../progress';
import { Particles, Sky } from './motion';
import { AudioControls, useBirthdaySound } from './sound';

const introKey = 'birthday-intro-seen';
const IntroActive = createContext(false);
export const useIntroActive = () => useContext(IntroActive);

function readIntro() {
  try { return !sessionStorage.getItem(introKey); } catch { return true; }
}

export function CinematicIntro({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [checked, setChecked] = useState(false);
  const [opening, setOpening] = useState(false);
  const [typed, setTyped] = useState(0);
  const sound = useBirthdaySound();
  const dialog = useRef<HTMLDialogElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const destination = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const script = birthday.intro.join('\n');
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setVisible(!location.hash && readIntro());
    setChecked(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    dialog.current?.showModal();
    skip.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    if (reduced.current) { setTyped(script.length); return; }
    const id = window.setInterval(() => setTyped(n => {
      if (n + 1 >= script.length) window.clearInterval(id);
      return Math.min(n + 1, script.length);
    }), 32);
    return () => window.clearInterval(id);
  }, [script, visible]);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function dismiss() {
    try { sessionStorage.setItem(introKey, '1'); } catch {}
    dialog.current?.close();
    setVisible(false);
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
    requestAnimationFrame(() => destination.current?.focus({ preventScroll: true }));
  }

  function open() {
    if (opening) return;
    setOpening(true);
    sound.start();
    sound.effect('open');
    if (reduced.current) dismiss();
    else timer.current = setTimeout(dismiss, 1350);
  }

  const lines = script.slice(0, typed).split('\n');

  return <IntroActive.Provider value={!checked || visible}>
    <div className="journey-content" ref={destination} tabIndex={-1} inert={visible}>{children}</div>
    {!checked && <>
      <div className="intro-prelude" aria-hidden="true">♡</div>
      <noscript><style>{'.intro-prelude { display: none; }'}</style></noscript>
    </>}
    {visible && <dialog ref={dialog} className={`cinema intro-scene${opening ? ' intro-opening' : ''}`} aria-label="Birthday introduction" onCancel={event => { event.preventDefault(); dismiss(); }}>
      <Sky count={17} />
      <button ref={skip} className="skip-intro soft-button" type="button" onClick={dismiss}>Skip intro</button>
      <div className="intro-inner">
        <div className="intro-copy">
          <div className="sr-only">{birthday.intro.map(line => <p key={line}>{line}</p>)}</div>
          {birthday.intro.map((line, i) => <p key={line} aria-hidden="true">{lines[i] && <span>{lines[i]}</span>}<i>{line}</i></p>)}
        </div>
        <div className={`intro-envelope-wrap${opening ? ' letter-open' : ''}`} aria-hidden="true">
          <span className="love-envelope">
            <span className="love-envelope-back" /><span className="love-envelope-flap" />
            <span className="love-envelope-note"><span>♡</span></span><span className="love-envelope-pocket" /><span className="love-envelope-seal">♥</span>
          </span>
          {opening && <Particles kind="party" count={22} />}
        </div>
        <button className="primary" type="button" onClick={open} aria-disabled={opening}>Open my heart ♡</button>
      </div>
      <AudioControls />
    </dialog>}
  </IntroActive.Provider>;
}

export function ReplayButton() {
  const router = useRouter();
  return <button className="primary" type="button" onClick={() => {
    resetProgress();
    try { sessionStorage.removeItem(introKey); sessionStorage.removeItem('birthday-secret-announced'); } catch {}
    router.push('/');
  }}>Replay our birthday story <span aria-hidden="true">↻</span></button>;
}

export function LoveNote() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || birthday.littleNotes.length < 2) return;
    const timer = setInterval(() => { if (!document.hidden) setIndex(i => (i + 1) % birthday.littleNotes.length); }, 6200);
    return () => clearInterval(timer);
  }, []);
  return <p className="little-note" key={index}>{birthday.littleNotes[index]}</p>;
}
