// The order here is the story order. Use local paths under public/memories.
export type MemoryPhoto = {
  id: string;
  category: 'first-meeting' | 'portrait' | 'kiss' | 'together';
  title: string;
  path: string;
  alt: string;
  caption: string;
  date: string;
  message: string;
  hiddenNote?: string;
};

export const photos: MemoryPhoto[] = [
  {
    id: 'first-1', category: 'first-meeting', title: 'First meeting, frame one',
    path: '/memories/first-meeting-01.webp', alt: 'Illustrated selfie of us leaning together under warm ceiling lights',
    caption: 'The first page of us', date: '', message: 'Of all the things I could go back and see again, I’d start here.',
  },
  {
    id: 'first-2', category: 'first-meeting', title: 'First meeting, frame two',
    path: '/memories/first-meeting-02.webp', alt: 'Illustrated selfie of us cheek to cheek, with a white scarf and a striped shirt',
    caption: 'A little closer', date: '', message: 'I love having these little pieces of the day I met you.',
  },
  {
    id: 'first-3', category: 'first-meeting', title: 'First meeting, frame three',
    path: '/memories/first-meeting-03.webp', alt: 'Illustrated selfie of us beneath a line of glowing ceiling lights',
    caption: 'Under the warm lights', date: '', message: 'My favorite part of this picture is how it feels to look at us together.',
  },
  {
    id: 'first-4', category: 'first-meeting', title: 'First meeting, frame four',
    path: '/memories/first-meeting-04.webp', alt: 'Illustrated close-up selfie of us smiling softly beside each other',
    caption: 'One more from that day', date: '', message: 'I’m so glad this was only the beginning.',
    hiddenNote: 'If I could step into this picture for a moment, I’d tell you how lucky I feel to know you.',
  },
  {
    id: 'portrait', category: 'portrait', title: 'Your portrait',
    path: '/memories/her-portrait.webp', alt: 'Illustrated portrait of you in a teal and gold sari and a red blouse',
    caption: 'There you are, beautiful', date: '', message: 'I hope one day you see yourself as tenderly as I see you.',
  },
  {
    id: 'kiss', category: 'kiss', title: 'The secret kiss',
    path: '/memories/the-kiss.webp', alt: 'Illustration of you kissing my cheek and holding my face in a sunlit park',
    caption: 'Sealed with a kiss', date: '', message: 'Can I have a lifetime of moments like this, please?',
  },
  {
    id: 'together-1', category: 'together', title: 'Golden garden',
    path: '/memories/golden-garden.webp', alt: 'Illustrated garden selfie of us in white, with potted plants behind us',
    caption: 'The way you look at me', date: '', message: 'I could keep looking at this picture just to see the way you look at me.',
    hiddenNote: 'I’d pick you in every universe.',
  },
  {
    id: 'together-2', category: 'together', title: 'Sunlit park',
    path: '/memories/sunlit-park.webp', alt: 'Illustrated selfie of us close together among sunlit trees',
    caption: 'Close to you', date: '', message: 'Some pictures feel like a hug. This is one of mine.',
  },
  {
    id: 'together-3', category: 'together', title: 'Bougainvillea sunset',
    path: '/memories/bougainvillea-sunset.webp', alt: 'Illustrated couple selfie beneath pink bougainvillea against a vivid sunset',
    caption: 'You and the last of the light', date: '', message: 'Even with a whole sunset behind us, I still look at you first.',
    hiddenNote: 'A little kiss, just because. ♡',
  },
];

export const story = {
  openingPhoto: 'first-1',
  coverPhoto: 'together-3',
  walletPhoto: 'together-2',
  insideJoke: '',
  beauty: "You might not always see what I see when I look at you. But if you could borrow my eyes for just a moment, you'd understand why I think you're the most beautiful girl in the world.",
  compliments: ['My beautiful girl', 'If only you could see what I see'],
  kissWarning: 'Warning: This memory might make you blush.',
  kiss: 'Can I have a lifetime of moments like this, please?',
  universe: "In a universe full of possibilities, you're still my favourite one.",
  unlockedLetter: 'If I had the chance to choose all over again, I’d still choose you. Happy birthday, my love.',
  wallet: 'If I could carry one moment with me everywhere, it would be this one.',
  finale: 'These are just a few of my favourite memories with you. The best part? We still have so many more to make.',
};

export const photoFor = (id: string) => photos.find(photo => photo.id === id);
