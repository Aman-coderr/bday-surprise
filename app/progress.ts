'use client';

import { useSyncExternalStore } from 'react';
import { gifts, type GiftId } from './gifts';

const storageKey = 'birthday-gifts-opened';
const giftMask = (1 << gifts.length) - 1;
let fallbackProgress: number | null = null;

function subscribe(callback: () => void) {
  window.addEventListener(storageKey, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(storageKey, callback);
    window.removeEventListener('storage', callback);
  };
}

function readProgress() {
  if (fallbackProgress !== null) return fallbackProgress;
  try {
    return Number(window.localStorage.getItem(storageKey)) & giftMask;
  } catch {
    return 0;
  }
}

function giftBit(id: GiftId) {
  return 1 << gifts.findIndex(gift => gift.id === id);
}

export function markOpened(id: GiftId) {
  const current = readProgress();
  const updated = current | giftBit(id);
  if (updated === current) return;

  writeProgress(updated);
}

function writeProgress(progress: number) {
  try {
    if (progress) window.localStorage.setItem(storageKey, String(progress));
    else window.localStorage.removeItem(storageKey);
    fallbackProgress = null;
  } catch {
    fallbackProgress = progress;
  }
  window.dispatchEvent(new Event(storageKey));
}

export function useOpenedGifts() {
  const progress = useSyncExternalStore(subscribe, readProgress, () => 0);
  return gifts.filter(gift => progress & giftBit(gift.id)).map(gift => gift.id);
}

export function resetProgress() {
  writeProgress(0);
}
