import { rotaryPhoneSVG, smartphoneSVG } from '../../assets/illustrations.js'
import { playRotaryRing, playNotificationDing } from '../../audio/synth.js'

export default {
  id: 'phone',
  category: 'Communication',
  title: '☎️ The Telephone',
  era: { from: '1950s', to: 'Today' },

  then: {
    label: 'Rotary Phone',
    blurb: 'You dialed each number by hand, one slow turn at a time.',
    detail:
      'Every digit meant sticking a finger in a hole and spinning the dial ' +
      'to a metal stop, then waiting for it to click its way back before ' +
      'you could dial the next number. Many homes shared one "party line" ' +
      'with neighbors — you might pick up the phone and hear someone else’s ' +
      'conversation already happening. And the phone never left the wall: ' +
      'the cord decided how far across the room you could pace.',
    art: rotaryPhoneSVG,
    sound: { label: 'Hear it ring', play: playRotaryRing },
  },

  now: {
    label: 'Smartphone',
    blurb: 'You tap a name — and you’re talking, texting, or video-calling anyone, anywhere.',
    detail:
      'The same pocket-sized device is also a camera, a map, a music player, ' +
      'a flashlight, a game console, and a window into nearly everything ' +
      'humans have ever written down. It has no cord, no party line, and it ' +
      'follows you everywhere — for better and for worse.',
    art: smartphoneSVG,
    sound: { label: 'Hear a notification', play: playNotificationDing },
  },

  funFact:
    'Dialing a single phone number on a rotary phone could take ten times ' +
    'longer than tapping it today — but that old phone never once needed ' +
    'charging.',

  order: 1,
}
