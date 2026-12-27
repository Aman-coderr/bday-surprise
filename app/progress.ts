'use client';

import { useSyncExternalStore } from 'react';
import { gifts, type GiftId } from './gifts';

const storageKey = 'birthday-gifts-opened';
let inMemoryProgress = 0;

function subscribe(callback: () => void) {
  window.addEventListener(storageKey, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(storageKey, callback);
    window.removeEventListener('storage', callback);
  };
}

function readProgress() {
  try {
    return (Number(window.localStorage.getItem(storageKey)) | inMemoryProgress) & 15;
  } catch {
    return inMemoryProgress;
  }
}

function giftBit(id: GiftId) {
  return 1 << gifts.findIndex(gift => gift.id === id);
}

export function markOpened(id: GiftId) {
  const current = readProgress();
  const updated = current | giftBit(id);
  if (updated === current) return;

  inMemoryProgress = updated;
  try {
    window.localStorage.setItem(storageKey, String(updated));
  } catch {
    // Keep the journey playable during this visit when storage is unavailable.
  }
  window.dispatchEvent(new Event(storageKey));
}

export function useOpenedGifts() {
  const progress = useSyncExternalStore(subscribe, readProgress, () => 0);
  return gifts.filter(gift => progress & giftBit(gift.id)).map(gift => gift.id);
}
