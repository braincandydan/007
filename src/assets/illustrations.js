// Simple flat-style SVG illustrations for content entries.
// Each export is a function returning an SVG markup string, viewBox 0 0 200 200,
// so they scale cleanly at any size the slider needs.

export function rotaryPhoneSVG() {
  return `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <rect x="20" y="70" width="160" height="30" rx="10" fill="#8a4b32"/>
    <ellipse cx="100" cy="70" rx="80" ry="14" fill="#a05a3c"/>
    <circle cx="100" cy="110" r="58" fill="#f4e9dc"/>
    <circle cx="100" cy="110" r="50" fill="#fffaf2"/>
    ${Array.from({ length: 10 }, (_, i) => {
      const angle = (i / 10) * Math.PI * 2 - Math.PI / 2
      const r = 36
      const cx = 100 + Math.cos(angle) * r
      const cy = 110 + Math.sin(angle) * r
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7" fill="#8a4b32"/>`
    }).join('')}
    <circle cx="100" cy="110" r="10" fill="#c9503c"/>
    <path d="M60 40 Q40 20 60 10 Q40 5 55 -5" stroke="#5b3524" stroke-width="4" fill="none" transform="translate(0,45)"/>
    <g transform="translate(30,10)">
      <rect x="0" y="0" width="140" height="34" rx="17" fill="#c9503c"/>
      <circle cx="14" cy="17" r="15" fill="#a83f2c"/>
      <circle cx="126" cy="17" r="15" fill="#a83f2c"/>
    </g>
  </svg>`
}

export function smartphoneSVG() {
  const icons = ['#ff6b6b', '#4ecdc4', '#ffd93d', '#6c5ce7', '#1abc9c', '#ff9f43', '#54a0ff', '#a29bfe', '#00d2d3']
  const grid = icons
    .map((color, i) => {
      const col = i % 3
      const row = Math.floor(i / 3)
      const x = 55 + col * 32
      const y = 55 + row * 32
      return `<rect x="${x}" y="${y}" width="22" height="22" rx="6" fill="${color}"/>`
    })
    .join('')
  return `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <rect x="45" y="10" width="110" height="180" rx="18" fill="#2d3436"/>
    <rect x="52" y="24" width="96" height="150" rx="4" fill="#dff9fb"/>
    <rect x="88" y="14" width="24" height="6" rx="3" fill="#636e72"/>
    ${grid}
    <rect x="82" y="180" width="36" height="4" rx="2" fill="#b2bec3"/>
  </svg>`
}

export function comingSoonSVG() {
  return `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <circle cx="100" cy="100" r="70" fill="#e9ecef"/>
    <path d="M100 55 L100 100 L130 120" stroke="#adb5bd" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="100" cy="100" r="70" fill="none" stroke="#ced4da" stroke-width="6" stroke-dasharray="10 10"/>
  </svg>`
}
