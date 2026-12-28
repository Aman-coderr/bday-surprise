import type { CSSProperties } from 'react';

export type BurstKind = 'hearts' | 'party' | 'fireworks' | 'kisses';

export function Particles({ kind = 'hearts', count = 16 }: { kind?: BurstKind; count?: number }) {
  const symbols = kind === 'kisses' ? ['♡', '💋', '♥'] : kind === 'hearts' ? ['♡', '♥', '✧', '❀'] : ['♥', '✦', '·', '❀', '★'];
  return <span className={`particle-burst burst-${kind}`} aria-hidden="true">
    {Array.from({ length: count }, (_, i) => {
      const t = 2 * Math.PI * i / count;
      const x = kind === 'fireworks' ? 16 * Math.sin(t) ** 3 : 16 * Math.cos(t);
      const y = kind === 'fireworks' ? -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) : 14 * Math.sin(t);
      return <span key={i} style={{ '--px': `${(x * 1.18).toFixed(3)}vmin`, '--py': `${(y * 1.18).toFixed(3)}vmin`, '--wait': `${(i % 5) * 34}ms` } as CSSProperties}>{symbols[i % symbols.length]}</span>;
    })}
  </span>;
}

export function Sky({ count = 13 }: { count?: number }) {
  const symbols = ['♡', '✧', '❀', '✦', '♡', '✿', '✧', '♥', '⋆', '🦋'];
  return <div className="dream-sky" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => <span key={i} style={{ '--left': `${(i * 37 + 9) % 100}%`, '--top': `${(i * 29 + 7) % 91}%`, '--delay': `${-i * 1.37}s`, '--duration': `${11 + i % 5 * 2}s` } as CSSProperties}>{symbols[i % symbols.length]}</span>)}
  </div>;
}

export function Bears({ pose = 'wave', warmth = 0 }: { pose?: 'wave' | 'hug' | 'kiss' | 'hold'; warmth?: number }) {
  return <svg className={`bears bears-${pose}`} style={{ '--warmth': warmth } as CSSProperties} viewBox="0 0 320 202" aria-hidden="true">
    <ellipse cx="160" cy="178" rx="125" ry="14" fill="#984361" opacity=".12" />
    {[0, 1].map(i => <g key={i} className={i ? 'bear-right' : 'bear-left'}>
      <g transform={`translate(${i ? 218 : 102} 105)`} stroke="#7f4b51" strokeWidth="2">
        <ellipse cy="39" rx="35" ry="33" fill={i ? '#f1ceb9' : '#d99779'} />
        <ellipse cy="43" rx="23" ry="20" fill="#f9dfcf" stroke="none" />
        <ellipse cx="-25" cy="63" rx="16" ry="11" fill="#e0a88d" />
        <ellipse cx="25" cy="63" rx="16" ry="11" fill="#e0a88d" />
        <ellipse className="bear-paw" cx={i ? 35 : -35} cy="25" rx="11" ry="17" fill={i ? '#f1ceb9' : '#d99779'} />
        <ellipse cx={i ? -29 : 29} cy="33" rx="10" ry="16" fill={i ? '#f1ceb9' : '#d99779'} />
        <circle cx="-31" cy="-37" r="16" fill={i ? '#f1ceb9' : '#d99779'} />
        <circle cx="31" cy="-37" r="16" fill={i ? '#f1ceb9' : '#d99779'} />
        <circle cx="-31" cy="-37" r="8" fill="#f7b4ba" stroke="none" />
        <circle cx="31" cy="-37" r="8" fill="#f7b4ba" stroke="none" />
        <ellipse cy="-13" rx="42" ry="37" fill={i ? '#f1ceb9' : '#d99779'} />
        <ellipse cy="1" rx="20" ry="14" fill="#f9dfcf" stroke="none" />
        <ellipse cx="-16" cy="-16" rx="3" ry="4" fill="#53303c" stroke="none" /><ellipse cx="16" cy="-16" rx="3" ry="4" fill="#53303c" stroke="none" />
        <ellipse cx="-26" cy="-3" rx="7" ry="4" fill="#e68e9d" opacity=".8" stroke="none" /><ellipse cx="26" cy="-3" rx="7" ry="4" fill="#e68e9d" opacity=".8" stroke="none" />
        <path d="M-5-2Q0-8 5-2Q0 6-5-2 M0 3q0 9 8 3 M0 3q0 9-8 3" fill="#7f4b51" strokeLinecap="round" />
        {i === 1 && <path d="M18-44q-7-18 7-11l8 7q13-11 17-1q5 11-17 4z" fill="#cf6588" />}
      </g>
    </g>)}
    <text x="160" y={pose === 'hold' ? '148' : '53'} textAnchor="middle" className="bear-heart" fill="#a84162" fontSize={pose === 'hold' ? '42' : '33'}>{pose === 'kiss' ? '♡' : '♥'}</text>
  </svg>;
}
