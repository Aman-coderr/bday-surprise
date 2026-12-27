import type { ReactNode } from 'react';
import type { Chapter, GiftId } from '../../gifts';

type ChapterContent = {
  name: string;
  title: string;
  message: ReactNode;
  action: string;
  next?: Chapter;
};

type IllustratedContent = ChapterContent & { art: Exclude<GiftId, 'letter' | 'flowers'> | 'heart' };

export const chapterContent: Record<'letter' | 'flowers', ChapterContent>
  & Record<Exclude<Chapter, 'letter' | 'flowers'>, IllustratedContent> = {
  letter: {
    name: 'A love letter',
    title: 'To my favorite person,',
    message: <>
      <p>Happy birthday, beautiful!</p>
      <p>Thank you for bringing so much happiness into my life. Your smile, your laugh, and all the little things that make you you are my favorite things.</p>
      <p>I hope this year brings you everything your heart wishes for. I feel so lucky I get to love you.</p>
      <p className="signature">Forever yours ♡</p>
    </>,
    action: 'Sending you a hug ♡',
  },
  flowers: {
    name: 'Flowers for you',
    title: 'Flowers for my flower',
    message: <><p>A little bouquet for the person who makes even ordinary days feel like spring.</p><p>I hope you always know how loved you are, today and every day. ♡</p></>,
    action: 'Keep my flowers ♡',
  },
  cake: {
    name: 'Make a wish',
    title: 'Close your eyes and wish!',
    art: 'cake',
    message: <><p>Here’s a tiny birthday cake just for you. Take a deep breath and make your sweetest wish.</p><p>I hope every one of your dreams comes true.</p></>,
    action: 'Blow out the candles',
    next: 'wish',
  },
  wish: {
    name: 'A birthday wish',
    title: 'I know you wished for us to be together always.',
    art: 'cake',
    message: null,
    action: 'Back to your gifts',
  },
  date: {
    name: 'A date with me',
    title: 'Your very own date coupon',
    art: 'date',
    message: <><p>Good for one date night of your choice. A cozy movie night, your favorite food, a long drive or wherever your heart takes us.</p><p>Valid forever. Unlimited hugs included. ♡</p></>,
    action: 'Claim my date ♡',
    next: 'date-night',
  },
  'date-night': {
    name: 'Date night',
    title: 'It’s a date!',
    art: 'date',
    message: <p>One special date, just the two of us. I can’t wait to make another beautiful memory with you. ♡</p>,
    action: 'Back to your gifts',
  },
  finale: {
    name: 'One last little thing',
    title: 'You are my favorite gift.',
    art: 'heart',
    message: <><p>Out of all the wonderful things in this world, my favorite is getting to share it with you.</p><p>May your birthday be as sweet, beautiful and special as you are to me.</p><p className="signature">I love you. Happy birthday, beautiful. ♡</p></>,
    action: 'Love you too ♡',
    next: 'always',
  },
  always: {
    name: 'Happy birthday',
    title: 'Always ♡',
    art: 'heart',
    message: <p>Happy birthday, my love.</p>,
    action: 'Back to the beginning',
  },
};
