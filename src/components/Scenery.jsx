import { motion } from 'framer-motion'
const rnd = (i, k) => { const x = Math.sin(i * 91.7 + k * 47.3) * 43758.5453; return x - Math.floor(x) }
const many = (n) => Array.from({ length: n }, (_, i) => i)

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      {many(60).map((i) => <i key={i} className="star" style={{ left: `${rnd(i, 1) * 100}%`, top: `${rnd(i, 2) * 90}%`, width: 1 + rnd(i, 3) * 2.5, animationDelay: `${rnd(i, 4) * 4}s` }} />)}
      <svg className="constellation" viewBox="0 0 200 100"><path d="M10 70L45 40L80 55L115 20L150 35L190 12" />{[[10,70],[45,40],[80,55],[115,20],[150,35],[190,12]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" />)}</svg>
      {many(36).map((i) => <i key={`s${i}`} className="snow" style={{ left: `${rnd(i, 5) * 100}%`, width: 2 + rnd(i, 6) * 4, animationDuration: `${9 + rnd(i, 7) * 10}s`, animationDelay: `${-rnd(i, 8) * 18}s` }} />)}
      {many(14).map((i) => <i key={`p${i}`} className="spark" style={{ left: `${rnd(i, 9) * 100}%`, top: `${30 + rnd(i, 10) * 65}%`, animationDelay: `${rnd(i, 11) * 6}s` }} />)}
    </div>
  )
}

export function Moon() {
  return (
    <motion.svg className="moon" viewBox="0 0 100 100" aria-hidden="true" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6 }}>
      <path d="M62 8a44 44 0 1 0 30 62A36 36 0 0 1 62 8z" fill="#f4dfa6" />
    </motion.svg>
  )
}

export function Tree({ className = '' }) {
  const lights = [[60,42],[50,58],[72,62],[42,82],[62,88],[82,84],[32,108],[54,114],[76,110],[92,112],[60,70],[46,98]]
  return (
    <svg className={`tree ${className}`} viewBox="0 0 120 160" aria-hidden="true">
      <rect x="53" y="128" width="14" height="22" fill="#4a2f20" />
      <path d="M60 18L90 66H76L102 98H84L112 132H8L36 98H18L44 66H30z" fill="#1f4a46" />
      <path d="M60 18L76 44q-16-8-32 0z" fill="#F5F4EF" opacity=".85" />
      <path d="M44 66q16-8 32 0M36 98q24-10 48 0" stroke="#F5F4EF" strokeWidth="3" fill="none" opacity=".7" />
      {lights.map(([x, y], i) => <circle key={i} className="bulb" cx={x} cy={y} r="3" fill={i % 3 ? '#E8C77E' : '#D99B45'} style={{ animationDelay: `${(i % 5) * .45}s` }} />)}
      <path className="bulb" d="M60 4l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z" fill="#E8C77E" />
    </svg>
  )
}

export function Lantern({ className = '' }) {
  return (
    <svg className={`lantern ${className}`} viewBox="0 0 40 90" aria-hidden="true">
      <path d="M20 0v26" stroke="#E8C77E" /><path d="M10 34l10-10 10 10z" fill="#c1832f" />
      <rect className="bulb" x="9" y="34" width="22" height="32" rx="5" fill="#f3b75a" />
      <path d="M20 34v32M9 66h22l-4 7H13z" stroke="#8a5a24" strokeWidth="2" fill="#c1832f" />
    </svg>
  )
}

export function Present({ tone = '#8e2f45', className = '' }) {
  return (
    <svg className={`present ${className}`} viewBox="0 0 60 60" aria-hidden="true">
      <rect x="6" y="22" width="48" height="34" rx="3" fill={tone} /><rect x="3" y="16" width="54" height="11" rx="3" fill={tone} />
      <path d="M27 16h6v40h-6z" fill="#E8C77E" /><path d="M30 16C12 0 8 20 30 16zm0 0c18-16 22 4 0 0z" fill="none" stroke="#E8C77E" strokeWidth="4" />
    </svg>
  )
}

export function Rooftops() {
  return (
    <svg className="roofs" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {[[0,56,80],[70,70,70],[132,50,90],[214,72,66],[272,48,84],[348,66,62]].map(([x, y, w], i) => <g key={i}>
        <rect x={x + 6} y={y} width={w - 12} height={110 - y} fill="#18233D" />
        <path d={`M${x} ${y + 2}L${x + w / 2} ${y - 30}L${x + w} ${y + 2}z`} fill="#344665" />
        <path d={`M${x} ${y + 2}L${x + w / 2} ${y - 30}L${x + w} ${y + 2}l-8 1L${x + w / 2} ${y - 20}L${x + 8} ${y + 3}z`} fill="#F5F4EF" />
        <rect className="bulb" x={x + w / 2 - 6} y={y + 14} width="12" height="14" rx="2" fill="#D99B45" />
      </g>)}
    </svg>
  )
}
