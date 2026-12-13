import { geoNaturalEarth1, geoPath, geoGraticule } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import atlas from 'world-atlas/countries-110m.json'
import { rounds } from './rounds'

const map = document.querySelector<SVGSVGElement>('#map')!
const world = atlas as unknown as Topology<{countries: GeometryCollection}>
const countries = feature(world, world.objects.countries)
countries.features = countries.features.filter(c => c.id !== '010')
const projection = geoNaturalEarth1().fitExtent([[6, 12], [794, 372]], countries)
const path = geoPath(projection)
const boundaries = countries.features.map(c => {
  const available = rounds.some(r => r.id === c.id)
  return `<path d="${path(c)}" ${available ? `data-id="${c.id}"` : ''}/>`
}).join('')
map.innerHTML = `
  <defs>
    <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="#716e62"/>
      <circle cx="2" cy="2" r="1.45" fill="#38372f"/>
    </pattern>
    <radialGradient id="shine"><stop stop-color="#ffce00"/><stop offset="1" stop-color="#ffbd00" stop-opacity="0"/></radialGradient>
  </defs>
  <path d="${path(geoGraticule().step([20, 20]).extent([[-180,-60],[180,80]])())}" fill="none" stroke="#948872" opacity=".38" stroke-width="1" stroke-dasharray="3 4"/>
  <g stroke="#f8efd9" stroke-width="1.2" fill="url(#dots)">${boundaries}</g>
  <g id="spot" pointer-events="none">
    <circle r="53" fill="url(#shine)"/>
    <circle class="wave" r="24" fill="none" stroke="#ef480f" stroke-width="3"/>
    <circle r="14" fill="none" stroke="#171611" stroke-width="2.5"/>
    <circle r="7" fill="#ff461c" stroke="#fff5df" stroke-width="2"/>
  </g>`

export function highlight(round: typeof rounds[number]) {
  const point = projection(round.center)!
  map.setAttribute('aria-label', 'World map highlighting ' + round.country)
  map.querySelectorAll('[data-id]').forEach(p => p.classList.toggle('selected', p.getAttribute('data-id') === round.id))
  map.querySelector('#spot')!.setAttribute('transform', `translate(${point.join(' ')})`)
}
