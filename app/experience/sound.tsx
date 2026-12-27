'use client';

import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { birthday } from '../birthday-content';

type Cue = 'open' | 'heart' | 'kiss' | 'celebrate';
type Preferences = { muted: boolean; volume: number };
const AudioSettings = createContext({
  start: () => {}, effect: (_cue: Cue) => {},
  settings: { muted: false, volume: .36 },
  update: (_settings: Preferences) => {},
});

export const useBirthdaySound = () => useContext(AudioSettings);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState({ muted: false, volume: .36 });
  const player = useRef<HTMLAudioElement>(null);
  const context = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('birthday-audio') ?? 'null');
      if (stored && typeof stored.muted === 'boolean' && Number.isFinite(stored.volume)) {
        setSettings({ muted: stored.muted, volume: Math.max(0, Math.min(1, stored.volume)) });
      }
    } catch {}
    return () => { void context.current?.close().catch(() => {}); };
  }, []);

  useEffect(() => {
    if (player.current) {
      player.current.muted = settings.muted;
      player.current.volume = settings.volume;
    }
  }, [settings]);

  function start() {
    if (!settings.muted) void player.current?.play().catch(() => {});
  }

  function update(next: typeof settings) {
    setSettings(next);
    try { localStorage.setItem('birthday-audio', JSON.stringify(next)); } catch {}
    if (next.muted) player.current?.pause();
    else {
      if (player.current) {
        player.current.muted = false;
        player.current.volume = next.volume;
        void player.current.play().catch(() => {});
      }
    }
  }

  function effect(cue: Cue) {
    if (settings.muted || !settings.volume || !window.AudioContext) return;
    try {
      const ctx = context.current ??= new AudioContext();
      void ctx.resume().catch(() => {});
      const duration = cue === 'celebrate' ? .32 : .11;
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length) ** 3;
      const source = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      source.buffer = buffer;
      filter.type = 'bandpass';
      filter.frequency.value = { heart: 460, kiss: 920, open: 1650, celebrate: 2450 }[cue];
      gain.gain.value = settings.volume * .24;
      source.connect(filter).connect(gain).connect(ctx.destination);
      source.start();
      source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
    } catch {}
  }

  return (
    <AudioSettings.Provider value={{ start, effect, settings, update }}>
      {children}
      {birthday.music && <audio ref={player} src={birthday.music} preload="none" loop />}
    </AudioSettings.Provider>
  );
}

export function AudioControls() {
  const [controls, setControls] = useState(false);
  const { settings, start, update } = useBirthdaySound();
  const options = useId();
  return <div className="sound-control">
    {controls && <div className="sound-popover" id={options}>
      <button type="button" className="soft-button" onClick={() => update({ ...settings, muted: !settings.muted })}>
        {settings.muted ? 'Unmute' : 'Mute'}
      </button>
      <label>Volume <input type="range" min="0" max="1" step=".05" value={settings.volume} onChange={event => update({ ...settings, volume: Number(event.target.value) })} /></label>
    </div>}
    <button type="button" className="sound-toggle" aria-label={settings.muted ? 'Sound settings, muted' : 'Sound settings'} aria-expanded={controls} aria-controls={controls ? options : undefined}
      onClick={() => { setControls(!controls); if (!controls) start(); }}>
      <span aria-hidden="true">{settings.muted ? '♪̸' : '♫'}</span>
    </button>
  </div>;
}
