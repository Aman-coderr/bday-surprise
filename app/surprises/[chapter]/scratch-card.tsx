'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { birthday } from '../../birthday-content';
import { markOpened } from '../../progress';
import { Particles } from '../../experience/motion';
import { useBirthdaySound } from '../../experience/sound';

const width = 560;
const height = 330;
const cell = 14;
const cols = Math.ceil(width / cell);
const rows = Math.ceil(height / cell);
const radius = 28;

export function ScratchCard() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef<number | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const cleared = useRef(new Set<number>());
  const [revealed, setRevealed] = useState(false);
  const sound = useBirthdaySound();

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const sheen = ctx.createLinearGradient(0, 0, width, height);
    sheen.addColorStop(0, '#a94d68'); sheen.addColorStop(.4, '#f5c7bb'); sheen.addColorStop(.55, '#ffd9c5'); sheen.addColorStop(1, '#b95e76');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fff0dfb3';
    ctx.strokeRect(18, 18, width - 36, height - 36);
    ctx.strokeRect(24, 24, width - 48, height - 48);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6b2a44';
    ctx.font = '59px Georgia';
    ctx.fillText('♡', width / 2, height / 2 - 8);
    ctx.font = 'italic 27px Georgia';
    ctx.fillText('Scratch to see what’s inside', width / 2, height / 2 + 40);
  }, []);

  function reveal() {
    if (revealed) return;
    markOpened('date');
    setRevealed(true);
    sound.effect('celebrate');
  }

  function scratch(event: PointerEvent<HTMLCanvasElement>) {
    const target = event.currentTarget;
    const ctx = target.getContext('2d');
    if (!ctx) return;
    const bounds = target.getBoundingClientRect();
    const next = { x: (event.clientX - bounds.left) * width / bounds.width, y: (event.clientY - bounds.top) * height / bounds.height };
    const from = last.current ?? next;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineWidth = radius * 2;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(next.x + .001, next.y);
    ctx.stroke();
    last.current = next;

    const steps = Math.max(1, Math.ceil(Math.hypot(next.x - from.x, next.y - from.y) / cell));
    for (let i = 0; i <= steps; i++) {
      const x = Math.floor((from.x + (next.x - from.x) * i / steps) / cell);
      const y = Math.floor((from.y + (next.y - from.y) * i / steps) / cell);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (x + dx >= 0 && x + dx < cols && y + dy >= 0 && y + dy < rows) cleared.current.add((y + dy) * cols + x + dx);
      }
    }
  }

  return <div className="chapter-layout">
    <div className={`scratch-frame particle-anchor${revealed ? ' scratch-revealed' : ''}`}>
      <div className="gold-ticket" aria-hidden={!revealed}><span aria-hidden="true">✦ ♡ ✦</span><strong>One magical date</strong><span>Good for the two of us</span></div>
      {!revealed && <canvas aria-hidden="true" ref={canvas} width={width} height={height}
        onPointerDown={event => {
          if (pointer.current !== null || event.button !== 0) return;
          pointer.current = event.pointerId;
          event.currentTarget.setPointerCapture(event.pointerId);
          scratch(event);
        }}
        onPointerMove={event => { if (pointer.current === event.pointerId && !revealed) scratch(event); }}
        onLostPointerCapture={() => { pointer.current = null; last.current = null; }}
        onPointerUp={event => {
          if (pointer.current !== event.pointerId) return;
          pointer.current = null;
          last.current = null;
          if (cleared.current.size / (rows * cols) >= .42) reveal();
        }}
        onPointerCancel={() => { pointer.current = null; last.current = null; }}
      />}
      {revealed && <Particles kind="party" />}
    </div>
    <div className="chapter-copy">
      <h1>Your very own date coupon</h1>
      <div aria-live="polite" className="chapter-message">{revealed ? <><p className="signature">{birthday.date.invitation}</p><p>{birthday.date.finePrint}</p><p>{birthday.date.original}</p></> : <p>Scratch the rose-gold seal to uncover our invitation.</p>}</div>
      {revealed ? <Link className="primary" href="/surprises/date-night">Claim my date ♡</Link> : <button className="primary" type="button" onClick={reveal}>Tap to reveal instead</button>}
    </div>
  </div>;
}
