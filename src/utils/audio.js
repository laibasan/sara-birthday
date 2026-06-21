// Procedural multi-theme audio — royalty-free Web Audio API

let ctx = null
let musicNodes = null
let musicPlaying = false
let currentTheme = null

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  return ctx
}

export function initAudio() {
  const c = getCtx()
  if (c.state === 'suspended') c.resume()
}

function tone(c, freq, type, start, dur, vol = 0.15) {
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(vol, start + 0.05)
  gain.gain.exponentialRampToValueAtTime(0.001, start + dur)
  osc.connect(gain)
  gain.connect(c.destination)
  osc.start(start)
  osc.stop(start + dur)
}

export function playClick() {
  const c = getCtx()
  tone(c, 880, 'sine', c.currentTime, 0.08, 0.12)
}

export function playSlash() {
  const c = getCtx()
  const len = c.sampleRate * 0.12
  const buf = c.createBuffer(1, len, c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
  const src = c.createBufferSource()
  src.buffer = buf
  const f = c.createBiquadFilter()
  f.type = 'bandpass'
  f.frequency.value = 2200
  const g = c.createGain()
  g.gain.value = 0.25
  src.connect(f)
  f.connect(g)
  g.connect(c.destination)
  src.start()
}

export function playHit() {
  const c = getCtx()
  tone(c, 1200, 'sine', c.currentTime, 0.12, 0.18)
  tone(c, 1600, 'triangle', c.currentTime + 0.05, 0.1, 0.1)
}

export function playMiss() {
  const c = getCtx()
  tone(c, 180, 'sawtooth', c.currentTime, 0.2, 0.12)
}

export function playVictory() {
  const c = getCtx()
  const t = c.currentTime
  ;[523, 659, 784, 1047].forEach((f, i) => tone(c, f, 'triangle', t + i * 0.12, 0.4, 0.18))
}

const THEMES = {
  intro: { freqs: [220, 277, 330], speed: 0.08, vol: 0.025 },
  training: { freqs: [196, 247, 294, 370], speed: 0.12, vol: 0.03 },
  battle: { freqs: [165, 220, 277], speed: 0.18, vol: 0.035 },
  celebration: { freqs: [262, 330, 392, 523], speed: 0.1, vol: 0.03 },
}

function startTheme(theme) {
  stopMusic()
  const c = getCtx()
  const cfg = THEMES[theme] || THEMES.intro
  musicNodes = cfg.freqs.map((freq, i) => {
    const osc = c.createOscillator()
    const gain = c.createGain()
    const lfo = c.createOscillator()
    const lfoG = c.createGain()
    lfo.frequency.value = cfg.speed + i * 0.04
    lfoG.gain.value = 6 + i * 2
    lfo.connect(lfoG)
    lfoG.connect(osc.frequency)
    osc.type = theme === 'battle' ? 'triangle' : 'sine'
    osc.frequency.value = freq
    gain.gain.value = cfg.vol
    osc.connect(gain)
    gain.connect(c.destination)
    osc.start()
    lfo.start()
    return { osc, lfo }
  })
  musicPlaying = true
  currentTheme = theme
}

export function stopMusic() {
  musicNodes?.forEach(({ osc, lfo }) => { try { osc.stop(); lfo.stop() } catch { /* */ } })
  musicNodes = null
  musicPlaying = false
  currentTheme = null
}

export function toggleMusic(on, theme = 'intro') {
  if (on) {
    if (musicPlaying && currentTheme === theme) return true
    startTheme(theme)
  } else {
    stopMusic()
  }
  return musicPlaying
}

export function setMusicTheme(theme) {
  if (musicPlaying) startTheme(theme)
  return theme
}

export function isMusicPlaying() { return musicPlaying }
