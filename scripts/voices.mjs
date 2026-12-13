// Run from the project root using the Node version in .nvmrc.
// No requests are made without an explicit generation flag.
import { mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { rounds } from '../src/rounds.ts'

const mode = process.argv[2]
if (mode && !['--sample', '--all'].includes(mode)) throw new Error('Use --sample or --all')
const lines = rounds.flatMap((round, i) => round.exchanges.flat().map(([speaker, text], j) => ({
  speaker, text, path: `voice-preview/${i+1}-${j+1}.mp3`
})))
const jobs = mode === '--sample' ? lines.slice(0, 4) : lines
console.log(jobs.length, 'lines,', jobs.reduce((n, job) => n + job.text.length, 0), 'characters')
if (!mode) {
  for (const { speaker, text, path } of jobs) console.log(path, speaker, text)
  process.exit(0)
}

const key = process.env.ELEVENLABS_API_KEY
if (!key) throw new Error('Missing ELEVENLABS_API_KEY')
const voiceId = speaker => process.env['VOICE_' + speaker.toUpperCase()]
for (const {speaker} of jobs) {
  if (!voiceId(speaker)) throw new Error('Missing voice ID for ' + speaker)
}

await mkdir('voice-preview', { recursive: true })
for (const {speaker, text, path} of jobs) {
  if (existsSync(path)) continue
  const id = encodeURIComponent(voiceId(speaker))
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${id}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2' }),
    signal: AbortSignal.timeout(60000),
  })
  if (!response.ok || !response.headers.get('content-type')?.startsWith('audio/')) {
    throw new Error(`ElevenLabs returned HTTP ${response.status} for ${speaker} at ${path}`)
  }
  const bytes = new Uint8Array(await response.arrayBuffer())
  if (!bytes.length) throw new Error('Empty response for ' + path)
  await writeFile(path, bytes, {flag: 'wx'})
  console.log('Saved', path)
}
