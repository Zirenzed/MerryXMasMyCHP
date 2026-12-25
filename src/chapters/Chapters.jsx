import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Heart, ImageIcon, MailOpen, RotateCcw, Sparkles, X } from 'lucide-react'
import { content } from '../content'
import { since } from '../lib/anniversary'
import Otter from '../components/Otter'
import { Lantern, Moon, Present, Rooftops, Tree } from '../components/Scenery'

const Head = ({ title, note }) => (
  <header className="head"><Otter size={86} sitting={false} /><h2>{title}</h2>{note && <p>{note}</p>}</header>
)

export function Hero({ next }) {
  const h = content.hero
  return (
    <div className="hero">
      <Moon />
      <div className="herotext">
        <p className="eyebrow">{h.eyebrow}</p>
        <h1>{h.heading}</h1>
        <p>{h.sub}</p>
        <button className="btn" onClick={next}>{h.cta} <ArrowRight size={18} /></button>
      </div>
      <div className="stage">
        <Lantern className="l1" />
        <Tree />
        <motion.div className="herootter" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5, type: 'spring', bounce: .35 }}>
          <Otter size="100%" />
        </motion.div>
        <Present className="p1" /><Present className="p2" tone="#344665" />
        <Rooftops />
        <div className="ledge" />
      </div>
    </div>
  )
}

export function Story() {
  const s = since(content.anniversary)
  return (
    <>
      <Head title="Our Little Story" note="เรื่องราวเล็ก ๆ ของเรา" />
      <div className="counter card">
        {[[s.years, 'ปี'], [s.months, 'เดือน'], [s.days, 'วัน']].map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
        <p>รวม {s.total.toLocaleString('th-TH')} วัน นับจาก 17 พฤษภาคม 2023</p>
      </div>
      <ol className="timeline">
        {content.timeline.map((t, i) => (
          <motion.li key={i} className="card" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <small>{t.date}</small><h3>{t.title}</h3><p>{t.text}</p>
          </motion.li>
        ))}
      </ol>
    </>
  )
}

export function Memories() {
  const [open, setOpen] = useState(null)
  const photo = open === null ? null : content.photos[open]
  const Frame = ({ p }) => p.src ? <img src={p.src} alt={p.caption} /> : <span className="empty"><ImageIcon /> รอรูปของเรา</span>
  return (
    <>
      <Head title="Memories Under the Stars" note="ความทรงจำใต้แสงดาว — แตะเพื่อดู" />
      <div className="gallery">
        {content.photos.map((p, i) => (
          <motion.button key={i} className="photo" whileHover={{ y: -4, rotate: i % 2 ? 1 : -1 }} onClick={() => setOpen(i)}>
            <Frame p={p} /><em>{p.caption}</em>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {photo && (
          <motion.div className="modal" role="dialog" aria-modal="true" aria-label={photo.caption} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} onKeyDown={(e) => e.key === 'Escape' && setOpen(null)}>
            <div className="photo big"><Frame p={photo} /><em>{photo.caption}</em></div>
            <button className="close" autoFocus aria-label="ปิด"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Little() {
  const [seen, setSeen] = useState([])
  return (
    <>
      <Head title="Little Things About You" note="เรื่องเล็ก ๆ ที่เป็นเธอ — แตะการ์ด" />
      <div className="grid2">
        {content.appreciations.map((a, i) => {
          const on = seen.includes(i)
          return (
            <motion.button key={a.label} className={`card flip ${on ? 'on' : ''}`} aria-pressed={on} whileTap={{ scale: .96 }} onClick={() => setSeen(on ? seen.filter((x) => x !== i) : [...seen, i])}>
              <motion.span key={String(on)} initial={{ rotateY: 90 }} animate={{ rotateY: 0 }}>
                {on ? <p>{a.text}</p> : <><Heart /><h3>{a.label}</h3></>}
              </motion.span>
            </motion.button>
          )
        })}
      </div>
    </>
  )
}

export function Letter() {
  const [open, setOpen] = useState(false)
  const l = content.letter
  return (
    <>
      <Head title="A Letter for Chompoo" note="จดหมายคริสต์มาสถึงชมพู่" />
      {!open ? (
        <motion.button className="envelope" onClick={() => setOpen(true)} animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
          <MailOpen size={56} /><span>เปิดจดหมาย</span>
        </motion.button>
      ) : (
        <motion.article className="paper" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <h3>{l.greeting}</h3>
          {l.paragraphs.map((p, i) => <motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 + i * .4 }}>{p}</motion.p>)}
          <p className="sign">{l.sign}</p>
        </motion.article>
      )}
    </>
  )
}

export function Gifts() {
  const [opened, setOpened] = useState([])
  const tones = ['#8e2f45', '#344665', '#a96f2c']
  return (
    <>
      <Head title="A Gift for You" note="ของขวัญของชมพู่ — แตะเพื่อแกะ" />
      <div className="gifts">
        {content.gifts.map((g, i) => {
          const on = opened.includes(i)
          return (
            <button key={g.name} className="gift card" aria-expanded={on} onClick={() => !on && setOpened([...opened, i])}>
              <motion.span className="box" animate={on ? { rotate: [0, -10, 10, -6, 0], scale: [1, 1.15, 1] } : {}}>
                <Present tone={tones[i % 3]} />
                {on && [...Array(8)].map((_, k) => <motion.i key={k} className="burst" initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos(k * .785) * 60, y: Math.sin(k * .785) * 60, opacity: 0 }} transition={{ duration: .9 }} />)}
              </motion.span>
              <h3>{g.name}</h3>
              {on && <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }}>{g.message}</motion.p>}
            </button>
          )
        })}
      </div>
    </>
  )
}

export function Finale({ restart }) {
  const reduce = useReducedMotion()
  const s = since(content.anniversary)
  return (
    <div className="finale">
      {!reduce && [...Array(40)].map((_, i) => (
        <motion.i key={i} className="confetti" style={{ left: `${(i * 37) % 100}%`, background: ['#E8C77E', '#D99B45', '#F5F4EF', '#c0566a'][i % 4] }}
          initial={{ y: '-5vh', opacity: 0 }} animate={{ y: '105vh', rotate: 540, opacity: [0, 1, 1, 0] }} transition={{ duration: 3 + (i % 5) * .5, delay: (i % 10) * .2, repeat: 2 }} />
      ))}
      <Sparkles className="gold" size={36} />
      <h2>{content.finale.heading}</h2>
      <Otter size={220} />
      <p>{content.finale.text}</p>
      <p className="days"><b>{s.total.toLocaleString('th-TH')}</b> วันของเรา และยังนับต่อไป</p>
      <button className="btn" onClick={restart}><RotateCcw size={18} /> เริ่มอีกครั้ง</button>
    </div>
  )
}
