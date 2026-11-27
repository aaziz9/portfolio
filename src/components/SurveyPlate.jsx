import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { contours } from '../lib/terrain'

const W = 480
const H = 360
const S = 5
const ease = [0.16, 1, 0.3, 1]
const traverse = [[8, 66], [20, 61], [33, 54], [41, 45], [44, 35], [52, 28], [63, 23], [79, 19]]
  .map(([x, y]) => `${x * S},${y * S}`)
  .join(' ')
const cols = 'ABCDEFGHIJKL'.split('')

export default function SurveyPlate() {
  const lines = useMemo(() => contours(S), [])
  const still = useReducedMotion()
  const t = (props) => (still ? { initial: false } : props)

  return (
    <svg
      viewBox="-26 -22 520 404"
      role="img"
      aria-labelledby="survey-title"
      className="h-auto w-full overflow-visible"
    >
      <title id="survey-title">Illustrative contour map of lunar terrain with a rover route from a start point to an excavation zone</title>
      <defs>
        <mask id="scan" maskUnits="userSpaceOnUse" x="-30" y="-30" width="560" height="440">
          <motion.rect
            x="-30" y="-30" height="440" fill="#fff"
            {...t({ initial: { width: 0 }, animate: { width: 560 }, transition: { duration: 1.8, ease } })}
            width={560}
          />
        </mask>
        <clipPath id="frame"><rect width={W} height={H} /></clipPath>
      </defs>

      <g fill="#fff" fontSize="9" fontWeight="600" style={{ fontVariantNumeric: 'tabular-nums' }} opacity="0.9">
        {cols.map((c, i) => (
          <text key={c} x={i * 40 + 20} y={-9} textAnchor="middle">{c}</text>
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <text key={i} x={-12} y={i * 40 + 23} textAnchor="middle">{i + 1}</text>
        ))}
      </g>

      <g stroke="#fff" fill="none">
        <rect width={W} height={H} strokeWidth="1.2" />
        <g opacity="0.16" strokeWidth="0.75">
          {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={(i + 1) * 40} x2={(i + 1) * 40} y2={H} />)}
          {Array.from({ length: 8 }, (_, i) => <line key={`h${i}`} y1={(i + 1) * 40} y2={(i + 1) * 40} x2={W} />)}
        </g>

        <g mask="url(#scan)" clipPath="url(#frame)" strokeLinecap="round">
          {lines.map((l, i) => (
            <path key={i} d={l.d} strokeWidth={l.index ? 1.15 : 0.6} opacity={l.index ? 0.9 : 0.45} />
          ))}
        </g>

        {!still && (
          <motion.line
            y1="-4" y2={H + 4} strokeWidth="1.5"
            initial={{ x1: 0, x2: 0, opacity: 1 }}
            animate={{ x1: W, x2: W, opacity: 0 }}
            transition={{ duration: 1.8, ease, opacity: { duration: 1.8, ease: 'easeIn' } }}
          />
        )}

        <rect x={355} y={45} width={110} height={95} strokeWidth="1" strokeDasharray="4 3" />

        <motion.polyline
          points={traverse}
          strokeWidth="2.2"
          strokeLinejoin="round"
          {...t({ initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay: 1.1, duration: 1.4, ease } })}
        />
      </g>

      <g fill="#fff">
        <rect x={33} y={323} width={12} height={12} />
        <circle cx={395} cy={95} r={5.5} />
        <circle cx={395} cy={95} r={11} fill="none" stroke="#fff" strokeWidth="1.2" />
      </g>
      <g fill="#fff" fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
        <text x={52} y={333}>START</text>
        <text x={360} y={38}>EXCAVATION ZONE</text>
      </g>

      <g transform="translate(366 336)" fill="#fff" fontSize="8.5" fontWeight="600">
        <rect width="25" height="5" />
        <rect x="25" width="25" height="5" fill="none" stroke="#fff" strokeWidth="1" />
        <rect x="50" width="25" height="5" />
        <rect x="75" width="25" height="5" fill="none" stroke="#fff" strokeWidth="1" />
        <text y="-5">0</text>
        <text x="100" y="-5" textAnchor="end">10 m</text>
      </g>
    </svg>
  )
}
