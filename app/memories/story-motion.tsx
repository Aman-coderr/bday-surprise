'use client';

import { useEffect, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';

export function NightLights({ count = 30 }: { count?: number }) {
  return <div className="night-lights" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => <i key={i} style={{
      '--x': `${(i * 47 + 13) % 99}%`, '--y': `${(i * 31 + 7) % 97}%`,
      '--beat': `${4 + i % 5}s`, '--wait': `${-i * .73}s`, '--dot': `${i % 5 === 0 ? 3 : 1.5}px`,
    } as CSSProperties} />)}
  </div>;
}

export function useInView<T extends HTMLElement>() {
  const element = useRef<T>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.arrived = 'true';
      observer.disconnect();
    }, { threshold: .18 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return element;
}

export function useSwipe(move: (direction: number) => void) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  return {
    onPointerDown(event: ReactPointerEvent<HTMLElement>) {
      if (!event.isPrimary || event.pointerType === 'mouse' || (event.target as HTMLElement).closest('button, a, summary, dialog')) return;
      start.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    },
    onPointerUp(event: ReactPointerEvent<HTMLElement>) {
      const point = start.current;
      start.current = null;
      if (!point || event.pointerId !== point.id) return;
      const delta = event.clientX - point.x;
      if (Math.abs(delta) > 44 && Math.abs(delta) > Math.abs(event.clientY - point.y) * 1.35) move(delta < 0 ? 1 : -1);
    },
    onPointerCancel() { start.current = null; },
  };
}

export function HeartTrail() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    const node = layer.current;
    if (!node) return;
    let last = 0;
    function trace(event: PointerEvent) {
      if (!node || !motion.matches || event.pointerType !== 'mouse' || document.querySelector('dialog[open]')) return;
      if (event.timeStamp - last < 145 || node.childElementCount >= 8) return;
      last = event.timeStamp;
      const heart = document.createElement('span');
      heart.textContent = '♡';
      heart.style.left = `${event.clientX}px`;
      heart.style.top = `${event.clientY}px`;
      heart.addEventListener('animationend', () => heart.remove(), { once: true });
      node.append(heart);
    }
    window.addEventListener('pointermove', trace, { passive: true });
    return () => { window.removeEventListener('pointermove', trace); node.replaceChildren(); };
  }, []);
  return <div ref={layer} className="heart-trail" aria-hidden="true" />;
}
