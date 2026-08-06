// Tiny procedural sound effects using the Web Audio API.
// No audio files needed — everything here is synthesized on the fly,
// so there's nothing to license and nothing to download.

let ctx = null

function getContext() {
  // Browsers require a user gesture before audio can play, so we create
  // (or resume) the context lazily, inside a click handler.
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone({ freq, start, duration, type = 'sine', gain = 0.2 }) {
  const audio = getContext()
  const osc = audio.createOscillator()
  const gainNode = audio.createGain()
  osc.type = type
  osc.frequency.value = freq
  gainNode.gain.setValueAtTime(0, audio.currentTime + start)
  gainNode.gain.linearRampToValueAtTime(gain, audio.currentTime + start + 0.01)
  gainNode.gain.linearRampToValueAtTime(0, audio.currentTime + start + duration)
  osc.connect(gainNode).connect(audio.destination)
  osc.start(audio.currentTime + start)
  osc.stop(audio.currentTime + start + duration + 0.02)
}

/** Old mechanical bell ringer: two alternating tones, in two short bursts. */
export function playRotaryRing() {
  const burst = (start) => {
    for (let t = 0; t < 0.35; t += 0.05) {
      tone({ freq: t % 0.1 < 0.05 ? 950 : 850, start: start + t, duration: 0.05, type: 'square', gain: 0.15 })
    }
  }
  burst(0)
  burst(0.55)
}

/** Bright, modern notification chime. */
export function playNotificationDing() {
  tone({ freq: 1318.5, start: 0, duration: 0.18, type: 'sine', gain: 0.22 })
  tone({ freq: 1760, start: 0.09, duration: 0.22, type: 'sine', gain: 0.18 })
}
