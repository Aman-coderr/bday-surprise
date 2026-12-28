'use client';

import Image from 'next/image';
import { useId, useRef, useState, type PointerEvent } from 'react';
import { useBirthdaySound } from '../experience/sound';
import type { MemoryPhoto } from './photos';

export function Photo({ photo, sizes, eager = false }: { photo?: MemoryPhoto; sizes: string; eager?: boolean }) {
  return <div className="story-image">
    {photo?.path ? <Image src={photo.path} alt={photo.alt || photo.title} fill sizes={sizes} loading={eager ? 'eager' : undefined} />
      : <span className="empty-frame"><span aria-hidden="true">♡</span><small>{photo?.title || 'Photograph'}<br />Photo to be added</small></span>}
  </div>;
}

export function PhotoCaption({ photo }: { photo: MemoryPhoto }) {
  return <figcaption>
    <span>{photo.caption || photo.title}</span>
    {photo.date && <small>{photo.date}</small>}
  </figcaption>;
}

export function PhotoViewer({ photo, className = '', sizes = '(max-width: 600px) 85vw, 420px' }: { photo: MemoryPhoto; className?: string; sizes?: string }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [opened, setOpened] = useState(false);
  const [reaction, setReaction] = useState(0);
  const lastTap = useRef(0);
  const title = useId();
  const sound = useBirthdaySound();

  function react() {
    setReaction(n => n + 1);
    sound.effect('heart');
  }

  function tap(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const now = performance.now();
    if (lastTap.current && now - lastTap.current < 330) {
      react();
      lastTap.current = 0;
      return;
    }
    lastTap.current = now;
  }

  return <div className={`viewable-photo ${className}`}>
    <div className="photo-surface" onPointerUp={tap}>
      <Photo photo={photo} sizes={sizes} />
      {reaction > 0 && <span key={reaction} className="photo-reaction" aria-hidden="true">♥</span>}
    </div>
    <button className="photo-tool photo-zoom" ref={openButton} type="button" aria-label={`View ${photo.title} full screen`} onClick={() => {
      viewer.current?.showModal();
      setOpened(true);
      closeButton.current?.focus();
    }}>↗</button>
    <button className="photo-tool photo-love" type="button" aria-label={`Send a heart to ${photo.title}`} onClick={react}>{reaction ? '♥' : '♡'}</button>
    <dialog className="photo-dialog" ref={viewer} aria-labelledby={title} onClose={() => {
      setOpened(false);
      openButton.current?.focus({ preventScroll: true });
    }}>
      <button className="soft-button" type="button" ref={closeButton} onClick={() => viewer.current?.close()}>Close <span aria-hidden="true">×</span></button>
      <figure>
        {opened && <Photo photo={photo} sizes="(max-width: 800px) 92vw, 820px" eager />}
        <figcaption id={title}>{photo.caption || photo.title}</figcaption>
      </figure>
    </dialog>
  </div>;
}
