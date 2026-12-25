import { useCallback, useEffect, useRef, useState } from 'react'
import { content } from '../content'

// "We Wish You a Merry Christmas" (traditional): [MIDI note, beats]
const tune = [[62,1],[67,1],[67,.5],[69,.5],[67,.5],[66,.5],[64,1],[64,1],[64,1],[69,1],[69,.5],[71,.5],[69,.5],[67,.5],[66,1],[62,1],[62,1],[71,1],[71,.5],[72,.5],[71,.5],[69,.5],[67,1],[64,1],[62,.5],[62,.5],[64,1],[69,1],[66,1],[67,2]]
const BEAT = .5

function musicBox() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)()
  let timer
  const loop = () => {
    let t = ctx.currentTime + .1
    for (const [note, beats] of tune) {
      for (const [mult, vol] of [[1, .09], [3, .015]]) {
        const osc = ctx.createOscillator(), gain = ctx.createGain()
        osc.frequency.value = 440 * 2 ** ((note + 12 - 69) / 12) * mult
        gain.gain.setValueAtTime(0, t)
        gain.gain.linearRampToValueAtTime(vol, t + .01)
        gain.gain.exponentialRampToValueAtTime(.0001, t + 1.4)
        osc.connect(gain).connect(ctx.destination)
        osc.start(t); osc.stop(t + 1.5)
      }
      t += beats * BEAT
    }
    const wait = (t + 1.5 - ctx.currentTime) * 1000
    // follow the audio clock so a suspended context does not stack loops
    const check = () => { if (ctx.currentTime >= t + 1.4) loop(); else timer = setTimeout(check, 250) }
    timer = setTimeout(check, wait)
  }
  loop()
  return {
    play: () => ctx.resume(),
    pause: () => ctx.suspend(),
    stop: () => { clearTimeout(timer); ctx.close() },
  }
}

function fileTrack(src) {
  const audio = new Audio(src)
  audio.loop = true
  audio.volume = .5
  return { play: () => audio.play(), pause: () => audio.pause(), stop: () => audio.pause() }
}

export function useMusic() {
  const player = useRef(null)
  const [playing, setPlaying] = useState(false)

  // must be called from a tap/click: browsers block autoplay
  const play = useCallback(() => {
    player.current ??= content.music.src ? fileTrack(content.music.src) : musicBox()
    setPlaying(true)
    Promise.resolve(player.current.play()).catch(() => setPlaying(false))
  }, [])

  const toggle = () => {
    if (!playing) return play()
    player.current.pause()
    setPlaying(false)
  }

  useEffect(() => () => { player.current?.stop(); player.current = null }, [])
  return { playing, play, toggle }
}
