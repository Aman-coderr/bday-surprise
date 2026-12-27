// Change these labels to personalize the gift collection.
export const gifts = [
  { id: 'letter', title: 'A love letter', description: 'A few words straight from my heart.', symbol: '♡' },
  { id: 'flowers', title: 'Flowers for you', description: 'A bouquet that will never wilt.', symbol: '✿' },
  { id: 'cake', title: 'Make a wish', description: 'A little birthday cake, just for you.', symbol: '✦' },
  { id: 'date', title: 'A date with me', description: 'One little adventure, on me.', symbol: '♡' },
] as const;

export type GiftId = (typeof gifts)[number]['id'];

export const chapters = ['letter', 'flowers', 'cake', 'wish', 'date', 'date-night', 'finale', 'always'] as const;
export type Chapter = (typeof chapters)[number];
