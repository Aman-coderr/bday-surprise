'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { birthday } from '../../birthday-content';
import { markOpened } from '../../progress';
import { Particles, Sky } from '../../experience/motion';
import { useBirthdaySound } from '../../experience/sound';

type Listening = 'idle' | 'requesting' | 'listening' | 'fallback';
type MicSession = { stream?: MediaStream; context?: AudioContext; frame?: number };

export function WishCake({ initiallyOut = false }: { initiallyOut?: boolean }) {
  const [out, setOut] = useState(initiallyOut);
  const [cut, setCut] = useState(false);
  const [status, setStatus] = useState<Listening>('idle');
  const [burst, setBurst] = useState(initiallyOut ? 1 : 0);
  const current = useRef<MicSession | null>(null);
  const sound = useBirthdaySound();

  const stop = useCallback(() => {
    const session = current.current;
    current.current = null;
    if (!session) return;
    if (session.frame !== undefined) cancelAnimationFrame(session.frame);
    session.stream?.getTracks().forEach(track => track.stop());
    void session.context?.close().catch(() => {});
  }, []);

  useEffect(() => {
    function pauseWhenHidden() {
      if (document.hidden && current.current) {
        stop();
        setStatus('idle');
      }
    }
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => {
      document.removeEventListener('visibilitychange', pauseWhenHidden);
      stop();
    };
  }, [stop]);

  function blow() {
    stop();
    setStatus('idle');
    markOpened('cake');
    setOut(true);
    setBurst(n => n + 1);
    sound.effect('celebrate');
  }

  async function listen() {
    if (current.current || out) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext) {
      setStatus('fallback');
      return;
    }
    const session: MicSession = {};
    current.current = session;
    setStatus('requesting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: {
        echoCancellation: true, autoGainControl: false, noiseSuppression: false,
      }, video: false });
      if (current.current !== session) { stream.getTracks().forEach(track => track.stop()); return; }
      session.stream = stream;
      const context = session.context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      context.createMediaStreamSource(stream).connect(analyser);
      await context.resume();
      if (current.current !== session) return;
      const samples = new Float32Array(analyser.fftSize);
      const start = performance.now();
      let baseline = .006;
      let loudSince = 0;
      setStatus('listening');

      const check = (time: number) => {
        if (current.current !== session) return;
        analyser.getFloatTimeDomainData(samples);
        let squares = 0, differences = 0;
        for (let i = 1; i < samples.length; i++) {
          squares += samples[i] ** 2;
          differences += (samples[i] - samples[i - 1]) ** 2;
        }
        const rms = Math.sqrt(squares / samples.length);
        if (time - start < 650) baseline = Math.max(baseline, Math.min(rms, .04));
        else if (rms > Math.max(.024, baseline * 2.7) && differences > squares * .065) {
          if (!loudSince) loudSince = time;
          if (time - loudSince > 180) { blow(); return; }
        } else loudSince = 0;
        if (time - start > 22000) { stop(); setStatus('fallback'); return; }
        session.frame = requestAnimationFrame(check);
      };
      session.frame = requestAnimationFrame(check);
    } catch {
      if (current.current === session) { stop(); setStatus('fallback'); }
    }
  }

  return <div className="chapter-layout">
    <div className={`chapter-art cake-theatre particle-anchor${out ? ' candles-out' : ''}${cut ? ' cake-cut' : ''}`}>
      <Sky count={8} />
      <div className="birthday-cake" aria-hidden="true">
        <div className="cake-candles">
          {[0,1,2,3,4].map(i => <span key={i} className="party-candle"><i className="candle-flame" /><i className="candle-smoke" /></span>)}
        </div>
        <div className="cake-tier cake-top"><span>♡</span></div>
        <div className="cake-tier cake-bottom"><span>♥</span></div>
        <div className="cake-plate" />
        <div className="cake-slice" />
      </div>
      {out && <Particles key={burst} kind={cut ? 'party' : 'fireworks'} count={24} />}
    </div>
    <div className="chapter-copy">
      {out ? <div className="cake-wish-reveal">
        <h1>{birthday.wish}</h1>
        <p className="chapter-message" aria-live="polite">{cut ? birthday.cake.sliced : 'Happy birthday, my love.'}</p>
        <div className="action-row">{!cut && <button className="primary" type="button" onClick={() => { setCut(true); setBurst(n => n + 1); sound.effect('heart'); }}>Cut the cake</button>}
          <Link className="soft-button" href="/#surprises">Back to your gifts</Link></div>
      </div> : <>
        <h1>{birthday.cake.title}</h1>
        <p className="chapter-message">{birthday.cake.invitation}</p>
        <div className="action-row">
          <button className="primary" type="button" onClick={blow}>Tap to blow out the candles</button>
          {status === 'requesting' || status === 'listening'
            ? <button className="soft-button" type="button" onClick={() => { stop(); setStatus('idle'); }}>Stop microphone</button>
            : <button className="soft-button" type="button" onClick={listen}>Use microphone</button>}
        </div>
        <p className="mic-note" role="status">{status === 'requesting' ? 'Waiting for permission. You can still tap to blow out the candles.'
          : status === 'listening' ? 'The microphone is on. Gently blow toward it.'
            : status === 'fallback' ? 'The microphone didn’t catch a blow. Tap the candle button to make your wish.'
              : 'Optional microphone access. Your audio is processed on this device and never recorded or sent.'}</p>
      </>}
    </div>
  </div>;
}
