// Keep personal details and media paths here. Files in public/ are public once deployed.
type Memory = { title: string; caption: string; photo: string | null; alt: string };
type Recording = { kind: 'video'; src: string; captions?: string } | { kind: 'audio'; src: string; transcript?: string };

export const birthday = {
  girlfriend: { name: '', nicknames: ['my love', 'beautiful'] },
  boyfriend: { name: '' },
  relationshipStart: '' as string, // Example shape: YYYY-MM-DD or an ISO date-time with offset.
  intro: [
    'Someone very special was born on this day...',
    'And somehow, out of billions of people, I got lucky enough to call her mine.',
    'Today is all about you, my love.',
  ],
  heading: 'Happy birthday,',
  welcome: 'Today is all about you. I made this little corner of the internet just for you, filled with tiny surprises and a whole lot of love.',
  littleNotes: ['I’d pick you in every universe.', 'You make the ordinary feel special.', 'A little kiss, just because. ♡'],
  letter: {
    greeting: 'To my favorite person,',
    paragraphs: [
      'Happy birthday, beautiful!',
      'Thank you for bringing so much happiness into my life. Your smile, your laugh, and all the little things that make you you are my favorite things.',
      'I hope this year brings you everything your heart wishes for. I feel so lucky I get to love you.',
    ],
    signature: 'Forever yours ♡',
  },
  reasons: [
    'Your smile makes the whole room feel warmer.',
    'Your laugh is one of my favorite sounds.',
    'You make even ordinary days feel like spring.',
    'I love all the little things that make you you.',
    'Being around you makes the world feel a little softer.',
    'I feel so lucky I get to love you.',
  ],
  memories: [
    { title: 'Our first conversation', caption: '', photo: null, alt: '' },
    { title: 'Our first meeting', caption: '', photo: null, alt: '' },
    { title: 'Our funniest memory', caption: '', photo: null, alt: '' },
    { title: 'My favourite moment with you', caption: '', photo: null, alt: '' },
    { title: 'The moment I realized how special you were', caption: '', photo: null, alt: '' },
    { title: 'Our future together', caption: '', photo: null, alt: '' },
  ] as Memory[],
  openWhen: [
    { title: 'Open when you miss me', message: 'Close your eyes for a second and imagine me reaching for your hand. I’m thinking of you, too.' },
    { title: 'Open when you feel sad', message: 'You can have a hard day and still be my favorite person. Take your time, love.' },
    { title: 'Open when you feel lonely', message: 'I wish I could sit beside you right now, even if we didn’t say a word.' },
    { title: 'Open when you need a hug', message: 'Come here. The long kind, where neither of us lets go first.' },
    { title: 'Open when you cannot sleep', message: 'Let your shoulders drop. Take one slow breath. The rest of tonight can wait.' },
    { title: 'Open when you forget how special you are', message: 'All those little things you barely notice about yourself are the reasons I feel so lucky.' },
    { title: 'Open when you are happy', message: 'Tell me everything. I want to hear the whole story and see that smile.' },
  ],
  flowers: {
    greeting: 'A little bouquet for the person who makes even ordinary days feel like spring.',
    closing: 'I hope you always know how loved you are, today and every day. ♡',
  },
  cake: {
    title: 'Close your eyes and make a wish.',
    invitation: 'Here’s a tiny birthday cake just for you. Take a deep breath and make your sweetest wish. I hope every one of your dreams comes true.',
    sliced: 'The first slice is yours. I’m claiming the next one. ♡',
  },
  arcade: {
    overflow: 'Oops! No meter in this universe can measure how much I love you.',
    foreverQuestion: 'Will you be my forever person?',
    foreverYes: 'I’d choose you again in a heartbeat. ♡',
    foreverReplies: [
      'Take your time. I brought cuddles for the wait.',
      'The bears are trying their best to look patient.',
      'I’ll be right here, saving you the coziest spot.',
    ],
    hug: 'Whenever you miss me, remember that my arms will always be your home.',
    kissMilestones: [
      { count: 100, message: 'A hundred kisses. And I’m still saving some for later.' },
      { count: 50, message: 'Fifty kisses! I hope your cheeks are ready.' },
      { count: 25, message: 'Twenty-five. A whole pocketful of kisses.' },
      { count: 10, message: 'Ten kisses and counting. This is how I get carried away.' },
    ],
  },
  wish: 'I know you wished for us to be together always.',
  date: {
    invitation: 'One magical date with your favourite person.',
    finePrint: 'Redeemable for unlimited hugs, kisses, cuddles, and beautiful memories.',
    original: 'Good for one date night of your choice. A cozy movie night, your favorite food, a long drive or wherever your heart takes us.',
    confirmation: 'One special date, just the two of us. I can’t wait to make another beautiful memory with you. ♡',
  },
  music: '' as string,
  recording: null as Recording | null,
  secretPrompt: 'Wait, baby... did you really think that was everything?',
  finalLetter: [
    'Out of all the wonderful things in this world, my favorite is getting to share it with you.',
    'May your birthday be as sweet, beautiful and special as you are to me.',
    'I love you. Happy birthday, beautiful. ♡',
  ],
  finale: [
    "Out of all the people in this world, I'd still choose you. Every single time.",
    'Happy Birthday, my love. Thank you for making my world a little more beautiful just by being in it.',
  ],
};
