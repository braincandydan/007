import { entries } from '../content/index.js'
import { comingSoonSVG } from '../assets/illustrations.js'

// Placeholder cards for topics not built yet — makes the roadmap visible
// and shows this is meant to grow, even with just one real entry so far.
const COMING_SOON = ['📺 Television', '📡 Getting Online', '📷 Photography']

export function renderHome() {
  const el = document.createElement('div')
  el.className = 'home'
  el.innerHTML = `
    <header class="hero">
      <h1>🕰️ Tech Time Machine</h1>
      <p>See how far we've come — and have fun doing it.</p>
    </header>
    <div class="card-grid" id="card-grid"></div>
  `

  const grid = el.querySelector('#card-grid')

  for (const entry of entries) {
    const card = document.createElement('a')
    card.href = `#/entry/${entry.id}`
    card.className = 'card'
    card.innerHTML = `
      <div class="card-art">${entry.now.art()}</div>
      <div class="card-title">${entry.title}</div>
      <div class="card-era">${entry.era.from} → ${entry.era.to}</div>
    `
    grid.appendChild(card)
  }

  for (const label of COMING_SOON) {
    const card = document.createElement('div')
    card.className = 'card card-disabled'
    card.innerHTML = `
      <div class="card-art">${comingSoonSVG()}</div>
      <div class="card-title">${label}</div>
      <div class="card-era">Coming soon!</div>
    `
    grid.appendChild(card)
  }

  return el
}
