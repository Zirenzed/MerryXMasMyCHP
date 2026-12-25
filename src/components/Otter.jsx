import { useId } from 'react'
// Original storybook otter — the only mascot used across the site
export default function Otter({ size = 200, sitting = true, className = '', label = 'นากน้อยสวมหมวกซานต้า' }) {
  const id = useId().replace(/:/g, '')
  const fur = `url(#${id}f)`, cream = `url(#${id}c)`, red = `url(#${id}r)`, scarf = `url(#${id}s)`
  return (
    <svg className={`otter ${className}`} width={size} viewBox={sitting ? '0 0 240 280' : '30 0 180 190'} role="img" aria-label={label}>
      <defs>
        <radialGradient id={`${id}f`} cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#a8744a" /><stop offset="1" stopColor="#5e3b27" /></radialGradient>
        <radialGradient id={`${id}c`} cx="50%" cy="35%" r="70%"><stop offset="0" stopColor="#f8e7cb" /><stop offset="1" stopColor="#d9b78c" /></radialGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d0473f" /><stop offset="1" stopColor="#8e222b" /></linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8C77E" /><stop offset="1" stopColor="#c1832f" /></linearGradient>
      </defs>
      {sitting && <g>
        <path d="M162 232c30 14 56 8 66-14 4-9-6-13-11-5-10 15-30 16-48 3z" fill={fur} />
        <path d="M120 140c-42 0-58 38-58 78 0 34 22 50 58 50s58-16 58-50c0-40-16-78-58-78z" fill={fur} />
        <ellipse cx="120" cy="212" rx="34" ry="46" fill={cream} />
        <ellipse cx="82" cy="262" rx="25" ry="13" fill="#5a3825" />
        <ellipse cx="158" cy="262" rx="25" ry="13" fill="#5a3825" />
        <path d="M82 176c-12 18-6 38 12 42 11 2 15-11 5-15-9-3-8-12-3-22z" fill="#754a30" />
        <path d="M158 176c12 18 6 38-12 42-11 2-15-11-5-15 9-3 8-12 3-22z" fill="#754a30" />
      </g>}
      <circle cx="60" cy="80" r="15" fill={fur} /><circle cx="180" cy="80" r="15" fill={fur} />
      <circle cx="60" cy="81" r="7" fill="#c79a75" /><circle cx="180" cy="81" r="7" fill="#c79a75" />
      <path d="M120 44c-46 0-70 30-70 66 0 34 30 52 70 52s70-18 70-52c0-36-24-66-70-66z" fill={fur} />
      <path d="M120 101c-12-10-52-2-52 25 0 21 24 31 52 31s52-10 52-31c0-27-40-35-52-25z" fill={cream} />
      {[91, 149].map((x) => <g key={x} className="eye">
        <circle cx={x} cy="99" r="11" fill="#2a170d" />
        <circle cx={x} cy="99" r="8.500" fill="#D99B45" />
        <circle cx={x} cy="99" r="5" fill="#241208" />
        <circle cx={x + 3} cy="95" r="3" fill="#fff" />
      </g>)}
      <path d="M108 116q12-8 24 0-2 10-12 12-10-2-12-12z" fill="#38221a" />
      <path d="M120 128v7m-12 1q6 7 12-1 6 8 12 1" fill="none" stroke="#5a3525" strokeWidth="2.500" strokeLinecap="round" />
      <ellipse cx="76" cy="124" rx="8" ry="5" fill="#e58a7b" opacity=".45" /><ellipse cx="164" cy="124" rx="8" ry="5" fill="#e58a7b" opacity=".45" />
      <path d="M86 128l-34-5m35 13l-32 6M154 128l34-5m-35 13l32 6" stroke="#f5f4ef" strokeWidth="1" opacity=".7" strokeLinecap="round" />
      <path d="M72 148q48 24 96 0l5 15q-53 30-106 0z" fill={scarf} />
      {sitting && <path d="M146 166l20 40-18 7-15-42z" fill={scarf} />}
      <path d="M70 64C78 24 120 6 154 24c20 10 30 28 32 46-12-10-20-14-28-14l8 12z" fill={red} />
      <path d="M66 72q52-34 108-2 6 8-2 14-52-28-104 2-9-6-2-14z" fill="#F5F4EF" />
      <circle cx="188" cy="72" r="12" fill="#F5F4EF" />
    </svg>
  )
}
