# A birthday for my favorite person

A Next.js birthday experience with four gift pages, a love arcade, a cinematic photo story, and a fifth surprise. The public assets are bundled with the project. The site keeps gift progress and sound preferences in the browser.

## Run it

Use Node.js 22.18 or newer. The project was verified using Node.js 24.

```sh
npm ci
npm run dev
npm run check-types
npm test
npm run build
```

If a restricted local environment prevents the Turbopack build worker from opening its local socket, use `npm run build -- --webpack` for local verification. Vercel can import the repository with the normal Next.js preset. The project requires no environment variables or database.

## Make it yours

Edit [app/birthday-content.ts](app/birthday-content.ts). It contains the intro, birthday greeting, original love letter, love reasons, date invitation, arcade messages, original closing letter, and finale. You can also edit the individual bouquet jokes in [app/surprises/bouquets.ts](app/surprises/bouquets.ts).

| To personalize | What to change |
| --- | --- |
| Names and nicknames | Fill in `girlfriend.name` and `boyfriend.name`. Edit `girlfriend.nicknames` to match how you talk to her. |
| Together Since | Set `relationshipStart` to a real date in `YYYY-MM-DD` format for midnight UTC, or provide an ISO date-time with your time zone offset. The counter appears in the memory story once you supply a date. |
| Our Memories | Edit the nine slots in [app/memories/photos.ts](app/memories/photos.ts). See the photo setup below. |
| Reasons and envelopes | Rewrite entries in `reasons` and `openWhen` in your own words. The garden and arcade share the reasons. Each star uses its photo’s `message`, then its `caption`, then a reason. |
| Background music | Add an original or appropriately licensed track to `public/media/` and set `music` to a path such as `/media/our-song.mp3`. The site plays it on a loop after an interaction. Leave the value empty to use the short interface sounds only. |
| Secret personal recording | Add your own file to `public/media/` and set `recording` as shown below. With the value set to `null`, the fifth gift opens a written letter. |

```ts
// Choose one of these values for recording.
{ kind: 'audio', src: '/media/birthday-voice-note.mp3', transcript: 'Your transcript goes here.' }
{ kind: 'video', src: '/media/birthday-video.mp4', captions: '/media/birthday-video.vtt' }
```

### Set up the nine photographs

The supplied photos are mapped to WebP copies in `public/memories/`. To replace a photo, copy the new file there and update its `path` to a public URL such as `/memories/first-meeting-01.webp`. Use `alt` to describe the photo, `caption` for the handwritten label, `date` for any date you want to display, and `message` for the note in the story and star reveal. Add a `hiddenNote` wherever you want a fold-out scrapbook note. The empty paths show labeled frames.

- The supplied first-meeting photos use their numbered order. If you have three, change the fourth slot’s category to `together` and use it for another couple photo.
- Assign the solo portrait and kiss to their matching slots. All nine photos appear in the star map, scrapbook, and final collage.
- Choose the opening, homepage, and wallet images via the IDs in `story`. Edit `insideJoke` to add a line to the homepage’s folded note. The compliments, constellation letter, and chapter messages are editable in the same file.
- Use oriented WebP or JPEG files around 1600–2000 pixels on their long edge if you’re exporting copies. Next.js serves responsive versions automatically.

Files under `public/` are accessible from their URLs on a live deployment. Add photos and recordings there only if you’re comfortable with that. The golden heart is part of the story flow and does not restrict access to public files.

## Check the birthday journey

1. Open the home page in a fresh browser profile. Try **Open my heart ♡**, **Skip intro**, and the sound controls. Reload to confirm your sound preferences persist.
2. Open each gift and use its main interaction. Open the envelope, tap a flower, blow or tap the candles, and scratch or tap to reveal the date. Return to the home page to open the hidden fifth gift.
3. Try the scratch card with a finger and a mouse. For the microphone option, use HTTPS or localhost, grant permission, and test blowing. Deny permission on a second try and use the tap alternative. Microphone samples are analyzed locally and the microphone is stopped on completion, cancellation, timeout, or route exit.
4. Swipe through the first meeting and scrapbook on a phone. Try opening the photo viewer, double-tapping a photo, and unfolding a tucked note. Open the kiss and wallet keepsakes. Discover all nine stars to reveal the constellation and unlock its letter, then open the finale hug.
5. Test the arcade and story with the keyboard and reduced motion enabled. **Replay our birthday story** resets gift progress and the intro in the current browser while keeping sound preferences and discovered stars.
