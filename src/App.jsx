import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Gift, Heart, Image, Mail, Moon, Sparkles, Star, Volume2, VolumeX } from 'lucide-react'
import { useMusic } from './lib/useMusic'
import { Sky } from './components/Scenery'
import { Finale, Gifts, Hero, Letter, Little, Memories, Story } from './chapters/Chapters'

const chapters = [
  ['A Christmas Night', Moon, Hero],
  ['Our Little Story', Heart, Story],
  ['Memories Under the Stars', Image, Memories],
  ['Little Things About You', Star, Little],
  ['A Letter for Chompoo', Mail, Letter],
  ['A Gift for You', Gift, Gifts],
  ['Our Story Continues', Sparkles, Finale],
]

export default function App() {
  const [i, setI] = useState(0)
  const Chapter = chapters[i][2]
  const music = useMusic()
  useEffect(() => { window.scrollTo(0, 0) }, [i])
  return (
    <MotionConfig reducedMotion="user">
      <Sky />
      <button className="music" onClick={music.toggle} aria-pressed={music.playing} aria-label={music.playing ? 'ปิดเพลง' : 'เปิดเพลง'}>
        {music.playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
      <AnimatePresence mode="wait">
        <motion.main key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: .4 }}>
          <Chapter next={() => { music.play(); setI(1) }} restart={() => setI(0)} />
        </motion.main>
      </AnimatePresence>
      {i > 0 && (
        <nav aria-label="บทต่าง ๆ">
          <button onClick={() => setI(i - 1)} aria-label="บทก่อนหน้า"><ChevronLeft /></button>
          {chapters.map(([name, Icon], k) => (
            <button key={name} className={k === i ? 'active' : ''} onClick={() => setI(k)} aria-label={name} aria-current={k === i ? 'page' : undefined}><Icon size={16} /></button>
          ))}
          <button onClick={() => setI(Math.min(i + 1, 6))} disabled={i === 6} aria-label="บทถัดไป"><ChevronRight /></button>
        </nav>
      )}
    </MotionConfig>
  )
}
