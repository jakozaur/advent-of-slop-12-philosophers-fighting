import '@fontsource/anton/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import '@fontsource/source-serif-4/latin-600.css'
import './style.css'
import { highlight } from './map'
import { rounds } from './rounds'

const get = (selector: string) => document.querySelector<HTMLElement>(selector)!
const dialog = document.querySelector('dialog')!
const sides = ['demand', 'supply'] as const
type Side = typeof sides[number]
const names = { Reagan: 'Ronald Reagan', Keynes: 'John Maynard Keynes', Laffer: 'Arthur Laffer', Roosevelt: 'Franklin D. Roosevelt' }
const sideOf = (name: keyof typeof names) => name === 'Keynes' || name === 'Roosevelt' ? 'demand' : 'supply'

let current = 0
let turn = 0
let paused = false
let elapsed = 0
let lastTime = performance.now()
let finished = false
const votes: (Side | undefined)[] = []
const score = (side: Side) => votes.filter(v => v === side).length
const round = () => rounds[current]!
const turnCount = () => round().exchanges.length * 2
const duration = 8200

function renderVotes() {
  for (const side of sides) {
    const button = get('.' + side + ' .vote')
    const voted = votes[current] === side
    button.setAttribute('aria-pressed', String(voted))
    button.innerHTML = `<svg viewBox="0 0 24 24"><path d="${voted ? 'M3 12l6 6L21 5' : 'M3 13v8h4v-8zM7 14l5-6 1-5q4 0 3 6l-1 2h5q2 0 1 4l-2 6H7'}"/></svg>${voted ? 'Voted' : 'Vote'} ${side}<span>&nbsp;side</span>`
  }
  get('.score').innerHTML = `<b class="demand">${score('demand')}</b><span>Votes</span><b class="supply">${score('supply')}</b>`
}

function renderTurn() {
  elapsed = 0
  lastTime = performance.now()
  const lines = round().exchanges.flat()
  const [speaker] = lines[turn]!
  // Keep the previous line in view so the reply always has context.
  for (const side of sides) {
    const article = get('article.' + side)
    const active = side === sideOf(speaker)
    article.classList.toggle('speaking', active)
    const index = active ? turn : turn - 1
    const [name, line] = lines[index < 0 ? 1 : index]!
    const text = index < 0 ? round().opening : line
    const label = index < 0 ? 'Opening' : index % 2 === 0 ? 'Boast' : 'Rebuttal'
    const bubble = article.querySelector('.bubble')!
    if (bubble.querySelector('p')!.textContent !== text) {
      bubble.querySelector('h3')!.innerHTML = `<span>${names[name]}</span><small>${label}</small>`
      bubble.querySelector('p')!.textContent = text
    }
  }
  get('#clock').innerHTML = Array.from({length: turnCount()}, (_, i) =>
    `<i class="${i < turn ? 'done' : i === turn ? 'now' : ''}"></i>`).join('')
  get('#skip').setAttribute('aria-label', turn + 1 < turnCount() ? 'Next speaker' : current + 1 < rounds.length ? 'Next round' : 'Show results')
}

function showRound(index: number) {
  current = (index + rounds.length) % rounds.length
  turn = 0
  const r = round()
  get('#round').innerHTML = `Round ${current + 1} <span>/ ${rounds.length}</span> <svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>`
  get('#next').setAttribute('aria-label', current + 1 === rounds.length ? 'Show results' : 'Next round')
  get('#country').innerHTML = `<strong>${r.flag} ${r.country}</strong><small>${r.years}</small>`
  highlight(r)
  renderTurn()
  renderVotes()
}

function modal(title: string, html: string) {
  get('#modal-heading').textContent = title
  get('#content').innerHTML = html
  dialog.showModal()
  dialog.scrollTop = 0
}

function showResults() {
  finished = true
  const d = score('demand'), s = score('supply')
  const result = d + s === 0 ? 'No votes cast' : d === s ? 'It’s a draw!' : d > s ? 'Demand side wins!' : 'Supply side wins!'
  modal(result, `<p class="tally"><b class="demand">Demand ${d}</b> vs <b class="supply">${s} Supply</b></p>
    <p>You voted in ${d+s} of ${rounds.length} rounds. ${d+s === 0 ? 'Choose a side while the teams argue to decide the match.' : 'The economists have requested a recount.'}</p>
    <button class="solid" id="restart">Play again</button>`)
  get('#restart').onclick = () => {
    votes.length = 0
    finished = false
    dialog.close()
    setPaused(false)
    showRound(0)
  }
}

function advance() {
  if (turn + 1 < turnCount()) {
    turn++
    renderTurn()
  } else if (current + 1 < rounds.length) showRound(current + 1)
  else showResults()
}

function chooseRound(filter?: string) {
  modal('Choose a round', rounds.map((r, i) => filter && r.id !== filter ? '' :
    `<button class="choice" data-round="${i}" aria-current="${current === i}">
      <span>${r.flag}</span><div>${r.country} · ${r.years}<small>${r.topic}</small></div>
      ${votes[i] ? `<b class="${votes[i]}">${votes[i]}</b>` : '›'}</button>`).join(''))
  dialog.querySelectorAll<HTMLButtonElement>('[data-round]').forEach(button => {
    button.onclick = () => {
      dialog.close()
      showRound(Number(button.dataset.round))
    }
  })
}

get('#teams').onclick = () => modal('Meet the teams', `
  <h3 class="demand">Demand side</h3>
  <p><b>John Maynard Keynes · Thinker</b><br>The British economist argued in <i>The General Theory</i> (1936) that weak spending can keep people out of work. Public spending can help fill the gap.</p>
  <p><b>Franklin D. Roosevelt · Policymaker</b><br>His New Deal put federal money into relief and large public works projects during the Great Depression. It began before Keynes published his book.</p>
  <h3 class="supply">Supply side</h3>
  <p><b>Arthur Laffer · Thinker</b><br>His curve links tax rates to revenue. At sufficiently high rates, a cut could bring in more by encouraging taxable activity. The wider tradition draws on Jean-Baptiste Say and Robert Mundell.</p>
  <p><b>Ronald Reagan · Policymaker</b><br>Reaganomics included the 1981 US tax cuts to encourage work and investment. In the UK, Margaret Thatcher also championed tax cuts and market reforms.</p>
  <p>These are fictional arguments across eras. The dialogue is satire. The fact check gives the historical context for each round.</p>`)
get('#facts').onclick = () => {
  const r = round()
  modal(r.topic, `<h3>${r.flag} ${r.country} · ${r.years}</h3><p>${r.context}</p><p>The dialogue is invented. The map uses modern borders.</p>
    <h3>Sources</h3>${r.sources.map(([label, url]) => `<p><a target="_blank" rel="noopener" href="${url}">${label} ↗</a></p>`).join('')}`)
}

function setPaused(value: boolean) {
  paused = value
  get('#pause').innerHTML = `<svg viewBox="0 0 24 24"><path d="${paused ? 'M5 3v18l15-9z' : 'M5 4h5v16H5zM14 4h5v16h-5z'}"/></svg>${paused ? 'Play' : 'Pause'}`
}
get('#pause').onclick = () => setPaused(!paused)
get('#skip').onclick = advance
get('#prev').onclick = () => showRound(current - 1)
get('#next').onclick = () => current + 1 === rounds.length ? showResults() : showRound(current + 1)
get('#country').onclick = get('#round').onclick = () => chooseRound()
get('#map').onclick = event => {
  const id = (event.target as Element).getAttribute('data-id')
  if (!id) return
  const matches = rounds.filter(r => r.id === id)
  if (matches.length > 1) chooseRound(id)
  else showRound(rounds.indexOf(matches[0]!))
}
for (const side of sides) {
  get('.' + side + ' .vote').onclick = () => {
    votes[current] = side
    renderVotes()
  }
}
get('#close').onclick = () => dialog.close()
dialog.onclick = e => {
  if (e.target === dialog && !dialog.matches(':hover')) dialog.close()
}
dialog.onclose = () => {
  if (finished) {
    finished = false
    setPaused(true)
    get('#skip').focus()
  }
}
document.onkeydown = event => {
  if (dialog.open || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === 'ArrowRight') advance()
  if (event.key === 'ArrowLeft') {
    if (turn > 0) { turn--; renderTurn() }
    else showRound(current - 1)
  }
  if (event.code === 'Space' && event.target === document.body) {
    event.preventDefault()
    setPaused(!paused)
  }
}

function tick(now: number) {
  if (!paused && !dialog.open && !document.hidden) {
    elapsed += Math.max(0, now - lastTime)
    get('#clock .now').style.setProperty('--time', Math.min(1, elapsed / duration).toString())
    if (elapsed >= duration) advance()
  }
  lastTime = now
  requestAnimationFrame(tick)
}
document.onvisibilitychange = () => { lastTime = performance.now() }
showRound(0)
setPaused(false)
requestAnimationFrame(tick)
