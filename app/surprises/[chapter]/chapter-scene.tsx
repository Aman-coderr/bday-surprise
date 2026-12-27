import Link from 'next/link';
import type { Chapter } from '../../gifts';
import { GiftArt } from '../../gift-art';
import { chapterContent } from './chapter-content';
import { FinaleGate, OpenedGift } from './scene-progress';
import { FlowerShuffle, LetterReveal } from './interactive-gifts';

const sparkles = ['✧', '✦', '♡', '·', '✧', '✦', '·', '♡'];

export function ChapterScene({ chapter }: { chapter: Chapter }) {
  if (chapter === 'letter' || chapter === 'flowers') {
    const { title, message, action } = chapterContent[chapter];
    return (
      <main className="shell chapter enter">
        <OpenedGift id={chapter} />
        <Link className="back-link" href="/#surprises"><span aria-hidden="true">←</span> Your surprises</Link>
        {chapter === 'letter'
          ? <LetterReveal title={title} message={message} action={action} />
          : <FlowerShuffle title={title} message={message} action={action} />}
      </main>
    );
  }

  const { name, title, art, message, action, next } = chapterContent[chapter];
  const isFinale = art === 'heart';
  const actionHref = next ? `/surprises/${next}` : chapter === 'always' ? '/' : '/#surprises';

  const scene = (
    <main className="shell chapter enter">
      {!isFinale && <OpenedGift id={art} />}
      <Link className="back-link" href="/#surprises"><span aria-hidden="true">←</span> Your surprises</Link>
      <div className={`chapter-layout scene-${chapter}`}>
        <div className={`chapter-art art-${art}`} aria-hidden="true">
          <div className="chapter-orbit" />
          <div className="scene-icon">{isFinale ? <span className="heart-art">♥</span> : <GiftArt gift={art} />}</div>
          {chapter === 'date-night' && <span className="date-stamp">It’s a date ♡</span>}
          <div className="scene-sparkles">
            {sparkles.map((sparkle, index) => <span key={index}>{sparkle}</span>)}
          </div>
        </div>
        <div className={chapter === 'wish' ? 'chapter-copy wish-reveal' : 'chapter-copy'}>
          <p className="eyebrow">{name}</p>
          <h1>{title}</h1>
          {message && <div className="chapter-message">{message}</div>}
          <Link className="primary" href={actionHref}>{action} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </main>
  );

  return isFinale ? <FinaleGate>{scene}</FinaleGate> : scene;
}
