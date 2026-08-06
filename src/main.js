import './style.css'
import { getEntry } from './content/index.js'
import { renderHome } from './ui/renderHome.js'
import { renderComparison } from './ui/renderComparison.js'

const app = document.getElementById('app')

function route() {
  const hash = window.location.hash
  const match = hash.match(/^#\/entry\/(.+)$/)

  app.innerHTML = ''
  window.scrollTo(0, 0)

  if (match) {
    const entry = getEntry(match[1])
    app.appendChild(entry ? renderComparison(entry) : renderHome())
    return
  }

  app.appendChild(renderHome())
}

window.addEventListener('hashchange', route)
route()
