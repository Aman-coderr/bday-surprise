'use client';

import Link from 'next/link';
import { useEffect, type ReactNode } from 'react';
import { gifts, type GiftId } from '../../gifts';
import { markOpened, useOpenedGifts } from '../../progress';

export function OpenedGift({ id }: { id: GiftId }) {
  useEffect(() => markOpened(id), [id]);
  return null;
}

export function FinaleGate({ children }: { children: ReactNode }) {
  const opened = useOpenedGifts();
  if (opened.length === gifts.length) return children;

  return (
    <main className="shell locked enter">
      <span className="finale-seal" aria-hidden="true">♡</span>
      <h1>One last little thing…</h1>
      <p>Open all four gifts to unlock your final surprise.</p>
      <Link className="primary" href="/#surprises">Go to your gifts <span aria-hidden="true">→</span></Link>
    </main>
  );
}
