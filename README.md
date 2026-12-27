# A birthday for my favorite person

A Next.js birthday experience with four gift pages, a love arcade, a memory timeline, and a fifth surprise. The public assets are bundled with the project. The site keeps gift progress and sound preferences in the browser.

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
| Together Since | Set `relationshipStart` to a real date in `YYYY-MM-DD` format for midnight UTC, or provide an ISO date-time with your time zone offset. The counter stays a placeholder until you supply a date. |
| Our Memories | Add a real caption and descriptive `alt` to each memory. Put photographs in `public/memories/` and set `photo` to a path such as `/memories/first-meeting.webp`. Empty memories display clearly labeled placeholders. |
| Reasons and envelopes | Rewrite entries in `reasons` and `openWhen` in your own words. The garden and the arcade share the reasons. The night sky uses a memory caption first and a reason when that caption is blank. |
| Background music | Add an original or appropriately licensed track to `public/media/` and set `music` to a path such as `/media/our-song.mp3`. The site plays it on a loop after an interaction. Leave the value empty to use the short interface sounds only. |
| Secret personal recording | Add your own file to `public/media/` and set `recording` as shown below. With the value set to `null`, the fifth gift opens a written letter. |

```ts
// Choose one of these values for recording.
{ kind: 'audio', src: '/media/birthday-voice-note.mp3', transcript: 'Your transcript goes here.' }
{ kind: 'video', src: '/media/birthday-video.mp4', captions: '/media/birthday-video.vtt' }
```

Files under `public/` are accessible from their URLs on a live deployment. Add photos and recordings there only if you’re comfortable with that. The golden heart is part of the story flow and does not restrict access to public files.

## Check the birthday journey

1. Open the home page in a fresh tab. Try **Open my heart ♡**, **Skip intro**, and the sound controls. Reload to confirm your sound preferences persist.
2. Open each gift and use its main interaction. Open the envelope, tap a flower, blow or tap the candles, and scratch or tap to reveal the date. Return to the home page to open the hidden fifth gift.
3. Try the scratch card with a finger and a mouse. For the microphone option, use HTTPS or localhost, grant permission, and test blowing. Deny permission on a second try and use the tap alternative. Microphone samples are analyzed locally and the microphone is stopped on completion, cancellation, timeout, or route exit.
4. Test the arcade and the memory sections with touch, keyboard, and reduced motion. **Replay our birthday story** at the finale resets gift progress and the intro in the current browser while keeping your sound preferences.
