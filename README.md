# Economist philosophers fighting

[Play Day 12 of Advent of AI Slop](https://jakozaur.github.io/advent-of-slop-12-philosophers-fighting/)

Keynes and Roosevelt argue with Laffer and Reagan over seven episodes in economic history. The dialogue is satire. Open **Fact check** to see the figures and sources behind each argument.

Vote for demand or supply during each round. Changing sides replaces your vote. The side with the most votes wins. Scores belong to the current playthrough in your browser and reset on replay or reload.

Choose a numbered round at the top or use the country name to pick an era. The speaking team stays in color. A blue or red check marks your vote on the round selector. If you haven’t voted when the last speaker finishes, a three-second countdown offers a final chance before the next round or the results. Voting during the countdown advances immediately. Pause or skip a speech with the playback controls. The left and right arrow keys step through speeches. Space pauses or resumes when no button is focused.

## How it was made

Codex in T3 Code, running GPT-6.3 Astra, built this static TypeScript and Vite page. At the documentation checkpoint the session reported 7,339,612 tokens, including 7,184,512 cached input tokens and 40,412 output tokens. This includes repeated context across calls and excludes image generation and final publishing checks.

The built-in image generator produced the [still caricatures](src/debaters.webp). The two teams share a single transparent image. The map uses modern borders. All fonts, art, geographic data and dialogue ship with the page.

Run `pnpm install` and `pnpm dev` to develop locally. Run `pnpm build` to typecheck and build. Pushing to main publishes to GitHub Pages through Actions.

## Narration

Select **Voice off** to start audio from the beginning of the current speech. Back and Next move one speech at a time. Opening a dialog or leaving the tab pauses playback. The 28 MP3s use stock [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) voices rendered locally with [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) and normalized with [FFmpeg](https://ffmpeg.org/). The voices are fictional performances.

| Role | Stock voice | Direction for an original replacement |
| --- | --- | --- |
| Keynes | bm_george | British lecturer, dry wit and deliberate pauses |
| Roosevelt | am_onyx | Warm American baritone, measured radio delivery |
| Reagan | am_michael | Breezy American storyteller, playful and confident |
| Laffer | am_fenrir | Brisk American professor, quick punchlines |

### Optional ElevenLabs recordings

1. Create four original voices with [Voice Design](https://elevenlabs.io/docs/eleven-creative/voices/voice-design) or select licensed voices. For a consenting performer, [Instant Voice Cloning](https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning/instant-voice-cloning) recommends 1 to 2 minutes of clean solo speech. Confirm the rights and consent required for each voice and its use in a public parody. Review the [use policy](https://elevenlabs.io/use-policy) before using any real person's voice.
2. Copy the four voice IDs. Create a local file named `.env.voices` in the project root using the following names. Keep this ignored file private. The public page needs only the finished MP3s.

```dotenv
ELEVENLABS_API_KEY=
VOICE_KEYNES=
VOICE_ROOSEVELT=
VOICE_REAGAN=
VOICE_LAFFER=
```

3. Run `node scripts/voices.mjs` to print the script and character count offline. The following commands use the [text-to-speech API](https://elevenlabs.io/docs/api-reference/text-to-speech/convert/) and spend ElevenLabs credits. First generate the four British round clips and listen to them.

```sh
node --env-file=.env.voices scripts/voices.mjs --sample
```

4. If the voices sound right, run `node --env-file=.env.voices scripts/voices.mjs --all`. Existing clips in `voice-preview/` are skipped. Move any clips you want to regenerate out of that folder first. Review the complete set, then copy the 28 MP3s into `public/audio/` with the same filenames. For example, `1-2.mp3` is round one, speech two.
5. Update the audio credits above, run `pnpm build`, and publish the reviewed MP3s with the entry. Keep the synthetic voice disclosure visible.

## Sources

- [Natural Earth](https://www.naturalearthdata.com/) country boundaries via [World Atlas](https://github.com/topojson/world-atlas), rendered with [D3 Geo](https://github.com/d3/d3-geo) and [TopoJSON Client](https://github.com/topojson/topojson-client)
- Fontsource [Anton](https://fontsource.org/fonts/anton), [IBM Plex Mono](https://fontsource.org/fonts/ibm-plex-mono) and [Source Serif 4](https://fontsource.org/fonts/source-serif-4)
- [Advent of AI Slop template and calendar badge](https://github.com/QuesmaOrg/advent-of-slop-template)
- [IMF, What Is Keynesian Economics?](https://www.imf.org/external/pubs/ft/fandd/2014/09/basics.htm)
- [Federal Reserve Bank of Atlanta, Historical Origins of Supply-Side Economics](https://fraser.stlouisfed.org/files/docs/publications/frbatlreview/pages/66482_1980-1984.pdf#page=3)
- [Laffer Center, supply-side history](https://laffercenter.org/documents/)
- [UK Parliament, 1982 unemployment figures](https://api.parliament.uk/historic-hansard/written-answers/1982/mar/02/unemployment-statistics)
- [House of Lords Library, the UK economy in the 1980s](https://lordslibrary.parliament.uk/the-uk-economy-in-the-1980s/)
- [FDR Library, jobs and relief](https://www.fdrlibrary.org/documents/356632/390882/teachable_greatdepression.pdf/f1abaaa3-4431-46f8-a081-9872bc2666f7#page=118)
- [Federal Reserve History, recession of 1937–38](https://www.federalreservehistory.org/essays/recession-of-1937-38)
- [IMF, Poland’s transition](https://www.elibrary.imf.org/display/book/9781557754110/ch01.xml)
- [OECD, 1994 economic survey of Poland](https://www.oecd.org/content/dam/oecd/en/publications/reports/1994/01/oecd-economic-surveys-poland-1994_g1g17229/eco_surveys-pol-1994-en.pdf#page=10)
- [IMF, Polish employment statistics](https://www.imf.org/external/pubs/ft/scr/1998/cr9851.pdf#page=54)
- [IMF, France and the European Monetary System](https://www.elibrary.imf.org/display/book/9781475506969/ch14.xml)
- [Brookings, the 1981 tax cuts](https://www.brookings.edu/articles/what-we-learned-from-reagans-tax-cuts/)
- [Federal Reserve History, recession of 1981–82](https://www.federalreservehistory.org/essays/recession-of-1981-82)
- [OECD, the German labour market](https://www.oecd.org/content/dam/oecd/en/publications/reports/2012/09/the-german-labour-market_g17a21a4/5k92sn01tzzv-en.pdf#page=14)
- [Central Statistics Office, 2015 annual results](https://www.cso.ie/en/releasesandpublications/er/nie/nationalincomeandexpenditureannualresults2015/)
- [OECD, why Irish GDP jumped](https://www.oecd.org/en/data/insights/data-explainers/2016/10/irish-gdp-up-by-26-per-cent-in-2015.html)

<details>
<summary>Illustration prompt</summary>

Create a single wide horizontal landscape, 2:1, transparent PNG editorial illustration plate for a vintage satirical newspaper. Two clearly SEPARATED equally large compact groups of two men each, four total, chest-up cutout portraits, all at the same scale. Clear transparent vertical gutter down the center, at least 12% of the width, the two teams looking directly at one another across the gap. Left half ONLY: Franklin D. Roosevelt (far left rear, pince-nez glasses, silver combed-back hair, determined toothy grin) and John Maynard Keynes (left front nearer center, distinctive high bald forehead, small dark moustache, dark hair at sides, outraged open mouth, leaning forward, thrusting an accusing index finger towards the right). BOTH face RIGHT in three quarter profile. Right half ONLY: Ronald Reagan (right front nearer center with his famous sculpted black pompadour hair and animated open mouth, jabbing his finger towards the left) and older Arthur Laffer (far right rear, thin silvery receding hair swept back, crinkled eyes, grinning smugly). BOTH face LEFT. Heads dominate. They are having a heated argument! No one looks at viewer. Suits and ties. Classic hand-inked political caricature, expressive enlarged heads, precise likenesses, crisp energetic black brush strokes, deep solid black shadows, fine engraving lines, visible comic book halftone dot shading, rough screenprinted realism. Very limited spot inks: ALL LEFT figures are black ink with strong cobalt blue overprint on suits and shadows, ALL RIGHT figures black ink with vermilion red overprint on suits and shadows, all faces ivory and black with slight matching tinted shadows. No other colors. Strong contrasts, no gradients. Keep entire ears hair and hands inside the image. Crop suits flush along the same straight horizontal bottom edge. No text, no marks or lettering, no background, no table, no props, no speech bubbles, no decorative elements, no outline around groups.

</details>
