import type { GiftId } from './gifts';

export function GiftArt({ gift }: { gift: Exclude<GiftId, 'flowers'> }) {
  switch (gift) {
    case 'letter':
      return <div className="art-icon envelope"><span className="wax-heart">♥</span></div>;
    case 'cake':
      return (
        <div className="art-icon mini-cake">
          <span className="plate" /><span className="cake-base" /><span className="icing" />
          {Array.from({ length: 3 }, (_, index) => (
            <span className="candle" key={index}><span className="flame" /><span className="smoke" /></span>
          ))}
        </div>
      );
    case 'date':
      return <div className="art-icon ticket"><span className="ticket-text">♡ <b>date night</b></span></div>;
  }
}
