// ============================================================================
// HOW TO ADD A NEW "THEN vs. NOW" COMPARISON
//
// 1. Copy this file into src/content/entries/ and rename it, e.g.
//      src/content/entries/television.js
// 2. Fill in the fields below.
// 3. Add an illustration for "then" and "now" — either reuse one from
//    src/assets/illustrations.js, or add a new exported function there
//    that returns an SVG string (viewBox 0 0 200 200).
// 4. Save. That's it — the homepage picks up every file in
//    src/content/entries/ automatically, no other code needs to change.
//
// Writing tip: aim for curiosity, not judgement. Both directions are
// interesting — what we gained AND what we gave up. A good funFact usually
// has a twist ("but you never had to charge it!") rather than just saying
// old = worse.
// ============================================================================

import { comingSoonSVG } from '../assets/illustrations.js'

export default {
  // Unique, url-safe id. Used in links — keep it short and stable.
  id: 'template-example',

  // Groups entries on the homepage (e.g. "Communication", "Home & Living",
  // "Media", "Getting Online"). Make one up if none fit.
  category: 'Example',

  // Short, friendly title shown on the card. An emoji up front reads well
  // to younger kids before they can read the words.
  title: '📺 Example Topic',

  // Rough time span this comparison covers. Keep it short.
  era: { from: '19xxs', to: 'Today' },

  then: {
    label: 'Old Thing',
    // One short sentence, plain language, no jargon. This is what a
    // 5-year-old hears first.
    blurb: 'A one-sentence, concrete description of how it worked.',
    // Optional: 2-4 sentences of extra depth for older / curious readers,
    // shown behind a "Tell me more" toggle. Leave undefined to omit.
    detail: undefined,
    art: comingSoonSVG,
    // Optional: { label, play } to attach a sound button. `play` is a
    // function imported from src/audio/synth.js (or a new one you add there).
    sound: undefined,
  },

  now: {
    label: 'New Thing',
    blurb: 'A one-sentence, concrete description of how it works today.',
    detail: undefined,
    art: comingSoonSVG,
    sound: undefined,
  },

  // The "insane to think about" one-liner. Try to frame it as a trade-off
  // rather than a verdict.
  funFact: 'Something surprising that goes both ways.',

  // Optional: lower numbers show first on the homepage. Omit to sort by title.
  order: undefined,
}
