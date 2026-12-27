import Link from 'next/link';
import { birthday } from '../../birthday-content';
import type { Chapter } from '../../gifts';
import { GiftArt } from '../../gift-art';
import { FinaleGate, OpenedGift } from './scene-progress';
import { GrandFinale, SecretGift } from '../../experience/finale';
import { FlowerGarden, LetterReveal } from './interactive-gifts';
import { ScratchCard } from './scratch-card';
import { WishCake } from './wish-cake';

export function ChapterScene({ chapter }: { chapter: Chapter }) {
  if (chapter === 'finale' || chapter === 'always') {
    return <FinaleGate>{chapter === 'finale' ? <SecretGift /> : <GrandFinale />}</FinaleGate>;
  }

  return (
    <main className="shell chapter enter">
      {chapter === 'wish' && <OpenedGift id="cake" />}
      {chapter === 'date-night' && <OpenedGift id="date" />}
      <Link className="back-link" href="/#surprises"><span aria-hidden="true">←</span> Your surprises</Link>
      {chapter === 'letter' && <LetterReveal />}
      {chapter === 'flowers' && <FlowerGarden />}
      {(chapter === 'cake' || chapter === 'wish') && <WishCake initiallyOut={chapter === 'wish'} />}
      {chapter === 'date' && <ScratchCard />}
      {chapter === 'date-night' && <div className="chapter-layout scene-date-night">
        <div className="chapter-art art-date" aria-hidden="true">
          <div className="chapter-orbit" /><div className="scene-icon"><GiftArt gift="date" /></div><span className="date-stamp">It’s a date ♡</span>
        </div>
        <div className="chapter-copy">
          <h1>It’s a date!</h1>
          <p className="chapter-message">{birthday.date.confirmation}</p>
          <Link className="primary" href="/#surprises">Back to your gifts ♡</Link>
        </div>
      </div>}
    </main>
  );
}
