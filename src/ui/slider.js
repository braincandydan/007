// A big, drag-anywhere before/after slider. Works with mouse, touch, and
// keyboard (arrow keys) so it's usable from a toddler's finger to a
// keyboard-only visitor.
export function createComparisonSlider({ thenArt, nowArt, thenLabel, nowLabel }) {
  const wrap = document.createElement('div')
  wrap.className = 'slider'

  wrap.innerHTML = `
    <div class="slider-frame">
      <div class="slider-side slider-now">${nowArt()}</div>
      <div class="slider-side slider-then" style="clip-path: inset(0 50% 0 0)">${thenArt()}</div>
      <div class="slider-tag slider-tag-then">${thenLabel}</div>
      <div class="slider-tag slider-tag-now">${nowLabel}</div>
      <div class="slider-handle"
           role="slider"
           tabindex="0"
           aria-label="Drag to compare ${thenLabel} and ${nowLabel}"
           aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"
           style="left: 50%">
        <span aria-hidden="true">↔</span>
      </div>
    </div>
  `

  const frame = wrap.querySelector('.slider-frame')
  const thenSide = wrap.querySelector('.slider-then')
  const handle = wrap.querySelector('.slider-handle')

  function setPosition(percent) {
    const clamped = Math.max(0, Math.min(100, percent))
    thenSide.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`
    handle.style.left = `${clamped}%`
    handle.setAttribute('aria-valuenow', String(Math.round(clamped)))
  }

  function percentFromClientX(clientX) {
    const rect = frame.getBoundingClientRect()
    return ((clientX - rect.left) / rect.width) * 100
  }

  let dragging = false
  const onMove = (clientX) => setPosition(percentFromClientX(clientX))

  handle.addEventListener('pointerdown', (e) => {
    dragging = true
    handle.setPointerCapture(e.pointerId)
  })
  frame.addEventListener('pointerdown', (e) => {
    dragging = true
    onMove(e.clientX)
  })
  frame.addEventListener('pointermove', (e) => {
    if (dragging) onMove(e.clientX)
  })
  window.addEventListener('pointerup', () => {
    dragging = false
  })

  handle.addEventListener('keydown', (e) => {
    const current = parseFloat(handle.getAttribute('aria-valuenow'))
    if (e.key === 'ArrowLeft') setPosition(current - 5)
    if (e.key === 'ArrowRight') setPosition(current + 5)
  })

  return wrap
}
