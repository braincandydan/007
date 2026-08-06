import { createComparisonSlider } from './slider.js'

function soundButton(side) {
  if (!side.sound) return ''
  return `<button class="sound-btn" data-play="1">🔊 ${side.sound.label}</button>`
}

export function renderComparison(entry) {
  const el = document.createElement('div')
  el.className = 'comparison'

  const hasDetail = entry.then.detail || entry.now.detail

  el.innerHTML = `
    <a href="#/" class="back-link">← Back</a>
    <h1>${entry.title}</h1>
    <p class="era-badge">${entry.era.from} → ${entry.era.to}</p>

    <div id="slider-mount"></div>

    <div class="side-by-side">
      <div class="side">
        <h2>${entry.then.label}</h2>
        <p>${entry.then.blurb}</p>
        ${soundButton(entry.then)}
      </div>
      <div class="side">
        <h2>${entry.now.label}</h2>
        <p>${entry.now.blurb}</p>
        ${soundButton(entry.now)}
      </div>
    </div>

    ${
      hasDetail
        ? `<button class="more-toggle" aria-expanded="false">Tell me more ▾</button>
           <div class="more-panel" hidden>
             ${entry.then.detail ? `<p><strong>${entry.then.label}:</strong> ${entry.then.detail}</p>` : ''}
             ${entry.now.detail ? `<p><strong>${entry.now.label}:</strong> ${entry.now.detail}</p>` : ''}
           </div>`
        : ''
    }

    <p class="fun-fact">💡 ${entry.funFact}</p>
  `

  const mount = el.querySelector('#slider-mount')
  mount.appendChild(
    createComparisonSlider({
      thenArt: entry.then.art,
      nowArt: entry.now.art,
      thenLabel: entry.then.label,
      nowLabel: entry.now.label,
    })
  )

  const thenBtn = el.querySelectorAll('.sound-btn')[0]
  const nowBtn = el.querySelectorAll('.sound-btn')[entry.then.sound ? 1 : 0]
  if (entry.then.sound && thenBtn) thenBtn.addEventListener('click', entry.then.sound.play)
  if (entry.now.sound && nowBtn) nowBtn.addEventListener('click', entry.now.sound.play)

  const moreBtn = el.querySelector('.more-toggle')
  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      const panel = el.querySelector('.more-panel')
      const expanded = moreBtn.getAttribute('aria-expanded') === 'true'
      moreBtn.setAttribute('aria-expanded', String(!expanded))
      panel.hidden = expanded
      moreBtn.textContent = expanded ? 'Tell me more ▾' : 'Show less ▴'
    })
  }

  return el
}
