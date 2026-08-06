// Auto-discovers every file in ./entries/ — dropping a new file there is
// enough to make it show up on the homepage. TEMPLATE.js lives one level up
// (outside entries/) specifically so it never gets picked up here.
const modules = import.meta.glob('./entries/*.js', { eager: true })

const REQUIRED = ['id', 'category', 'title', 'era', 'then', 'now', 'funFact']
const REQUIRED_SIDE = ['label', 'blurb', 'art']

function validate(entry, file) {
  const problems = []
  for (const field of REQUIRED) {
    if (entry[field] === undefined) problems.push(`missing "${field}"`)
  }
  for (const side of ['then', 'now']) {
    if (!entry[side]) continue
    for (const field of REQUIRED_SIDE) {
      if (entry[side][field] === undefined) problems.push(`missing "${side}.${field}"`)
    }
  }
  if (problems.length) {
    console.warn(`[content] Skipping ${file} — ${problems.join(', ')}. See src/content/TEMPLATE.js.`)
    return false
  }
  return true
}

export const entries = Object.entries(modules)
  .map(([file, mod]) => ({ file, entry: mod.default }))
  .filter(({ entry, file }) => entry && validate(entry, file))
  .map(({ entry }) => entry)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title))

export function getEntry(id) {
  return entries.find((e) => e.id === id)
}
