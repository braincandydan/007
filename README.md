# 🕰️ Tech Time Machine

An educational "then vs. now" site showing how far technology has come —
built to spark curiosity, not judgement, for ages 3 to 99.

Drag a slider between the old version of something and today's version,
hear what it sounded like, and read a fun fact about the trade-offs. No
account, no backend, just a static site.

This is a **proof of concept** with one comparison built out (the
telephone: rotary phone → smartphone) and a content model designed so
anyone can add more without touching the UI code.

## Run it

```bash
npm install
npm run dev       # dev server with hot reload
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
```

## Design principles

- **Works for a 3-year-old**: the main interaction is just dragging a big
  slider and tapping a sound button — no reading required to "get it."
- **Rewards a 99-year-old**: an optional "Tell me more" panel adds real
  depth (how party lines worked, what a rotary dial was actually doing)
  for anyone who wants it.
- **Curiosity, not judgement**: fun facts are written as trade-offs
  ("ten times slower to dial, but it never needed charging"), not as
  "look how bad the old thing was."
- **No external assets**: illustrations are inline SVG and sounds are
  synthesized with the Web Audio API — nothing to license, nothing to
  download, nothing that can go missing.

## Adding a new comparison

This is the part meant for non-developers (or a future you in a hurry):

1. Copy `src/content/TEMPLATE.js` into `src/content/entries/` and rename
   it, e.g. `src/content/entries/television.js`.
2. Fill in the fields — title, era, a one-sentence "then" and "now"
   description, and a fun fact. The template file has comments explaining
   each one.
3. Point `art` at an illustration. Reuse one from
   `src/assets/illustrations.js`, or add a new exported function there
   that returns an SVG string.
4. Optional: add a `sound` to either side by writing a small function in
   `src/audio/synth.js` and importing it.
5. Save. `src/content/index.js` auto-discovers every file in
   `src/content/entries/` — the homepage picks it up with no other code
   changes. If a required field is missing, the dev console will warn you
   and skip that entry instead of crashing the site.

## Project structure

```
index.html                 entry HTML
src/
  main.js                   tiny hash router (#/  and  #/entry/<id>)
  style.css                 all visual styling
  content/
    TEMPLATE.js              copy this to add a new comparison
    index.js                 auto-discovers entries/, validates required fields
    entries/
      phone.js               the one built-out comparison so far
  ui/
    renderHome.js            homepage grid (built entries + "coming soon" cards)
    renderComparison.js      the then/now detail view
    slider.js                accessible drag-to-compare slider (mouse/touch/keyboard)
  audio/
    synth.js                 procedurally generated sound effects
  assets/
    illustrations.js         inline SVG illustrations
```

## Roadmap ideas

Cards for these already show as "coming soon" on the homepage:

- 📺 Television: black-and-white → color → HD → 3D / Gaussian splats
- 📡 Getting Online: dial-up modem tones → instant broadband
- 📷 Photography: film & darkroom → digital → computational/AI

## Deploy

Static output in `dist/` after `npm run build` — deploy to GitHub Pages,
Vercel, Netlify, or any static host.
