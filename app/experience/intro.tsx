'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { birthday } from '../birthday-content';
import { resetProgress } from '../progress';
import { Photo } from '../memories/photo';
import { photoFor, story } from '../memories/photos';
import { NightLights } from '../memories/story-motion';
import { AudioControls, useBirthdaySound } from './sound';

const introKey = 'birthday-film-seen';
const IntroActive = createContext(false);
export const useIntroActive = () => useContext(IntroActive);

function readIntro() {
  try { return !localStorage.getItem(introKey); } catch { return true; }
}

export function CinematicIntro({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [checked, setChecked] = useState(false);
  const sound = useBirthdaySound();
  const dialog = useRef<HTMLDialogElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const destination = useRef<HTMLDivElement>(null);

  function dismiss(focus: boolean) {
    try { localStorage.setItem(introKey, '1'); } catch {}
    dialog.current?.close();
    setVisible(false);
    if (focus) requestAnimationFrame(() => destination.current?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    setVisible(!location.hash && readIntro());
    setChecked(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    dialog.current?.showModal();
    skip.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Give readers as much time as they want in reduced-motion mode.
    const timer = matchMedia('(prefers-reduced-motion: reduce)').matches
      ? undefined : window.setTimeout(() => dismiss(true), 7200);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  return <IntroActive.Provider value={!checked || visible}>
    <div className="journey-content" ref={destination} tabIndex={-1} inert={visible}>{children}</div>
    {!checked && <>
      <div className="intro-prelude" aria-hidden="true">♡</div>
      <noscript><style>{'.intro-prelude { display: none; }'}</style></noscript>
    </>}
    {visible && <dialog ref={dialog} className="film-intro night-paper" aria-label="Birthday introduction" onCancel={event => { event.preventDefault(); dismiss(true); }}>
      <NightLights count={22} />
      <button ref={skip} className="soft-button film-skip" type="button" onClick={() => dismiss(true)}>Skip intro</button>
      <div className="film-sequence">
        <p>{birthday.intro[0]}</p>
        <div className="film-frame"><Photo photo={photoFor(story.openingPhoto)} sizes="(max-width: 600px) 72vw, 430px" eager /></div>
        <p>{birthday.intro[1]}</p>
        <button className="soft-button film-enter" type="button" onClick={() => { sound.start(); sound.effect('open'); dismiss(true); }}>Open my heart ♡</button>
      </div>
      <AudioControls />
    </dialog>}
  </IntroActive.Provider>;
}

export function ReplayButton() {
  const router = useRouter();
  return <button className="primary" type="button" onClick={() => {
    resetProgress();
    try { localStorage.removeItem(introKey); } catch {}
    try { sessionStorage.removeItem('birthday-secret-announced'); } catch {}
    router.push('/');
  }}>Replay our birthday story <span aria-hidden="true">↻</span></button>;
}

export function LoveNote() {
  const [index, setIndex] = useState<number | null>(null);
  const sound = useBirthdaySound();
  const notes = story.insideJoke ? [...birthday.littleNotes, story.insideJoke] : birthday.littleNotes;
  return <div className="cover-note">
    <button type="button" className="folded-note" aria-label="Unfold a little note" onClick={() => {
      setIndex(previous => ((previous ?? -1) + 1) % notes.length);
      sound.effect('open');
    }}>♡</button>
    <p className="little-note" aria-live="polite" key={index}>{index === null ? 'P.S. There’s a little note here.' : notes[index]}</p>
  </div>;
}
