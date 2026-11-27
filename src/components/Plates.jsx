import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap, useGSAP, MOTION_OK } from '../lib/motion'

const ease = [0.16, 1, 0.3, 1]
const INK = 'var(--color-ink)'
const RED = 'var(--color-red)'
const SOFT = 'var(--color-ink-soft)'

function useDraw() {
  const still = useReducedMotion()
  return (delay = 0) =>
    still
      ? {}
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true, margin: '-12% 0px' },
          transition: { duration: 1.3, delay, ease },
        }
}

function Arrows() {
  return (
    <defs>
      <marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 8 4 0 8z" fill={INK} />
      </marker>
      <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line y2="6" stroke={SOFT} strokeWidth="0.8" />
      </pattern>
      <pattern id="hatch-red" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
        <line y2="5" stroke={RED} strokeWidth="0.9" />
      </pattern>
    </defs>
  )
}

function Box({ x, y, w, h, label, sub, tone = 'ink', draw, delay }) {
  const red = tone === 'red'
  return (
    <g>
      <motion.rect x={x} y={y} width={w} height={h} fill={red ? RED : 'var(--color-paper)'} stroke={red ? RED : INK} strokeWidth="1.3" {...draw(delay)} />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -2 : 4)} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={red ? '#fff' : INK}>{label}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize="10" fill={red ? '#fff' : SOFT}>{sub}</text>}
    </g>
  )
}

function Line({ d, draw, delay, dashed }) {
  return <motion.path d={d} fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray={dashed ? '4 3' : undefined} markerEnd="url(#ah)" {...draw(delay)} />
}

export function EmailPlate() {
  const draw = useDraw()
  return (
    <svg viewBox="0 0 360 250" role="img" aria-label="Flow diagram: an email thread and Google sign-in feed a FastAPI app, which calls the Text Bison model, stores data with SQLAlchemy, and returns a draft, summary or reply" className="w-full">
      <Arrows />
      <Box x={10} y={8} w={112} h={46} label="Email thread" sub="previous messages" draw={draw} />
      <Box x={136} y={8} w={112} h={46} label="Google OAuth 2.0" sub="sign-in" draw={draw} />
      <Box x={10} y={98} w={238} h={52} label="FastAPI app" sub="runs in Docker" draw={draw} delay={0.15} />
      <Box x={274} y={98} w={78} h={52} label="Text Bison" sub="Google LLM" draw={draw} delay={0.3} />
      <Box x={10} y={194} w={112} h={46} label="SQLAlchemy" sub="threads, users" draw={draw} delay={0.3} />
      <Box x={164} y={194} w={188} h={46} label="Draft, summary or reply" sub="back to the manager" tone="red" draw={draw} delay={0.45} />

      <Line d="M66 54V94" draw={draw} delay={0.25} />
      <Line d="M192 54V94" draw={draw} delay={0.25} />
      <Line d="M248 115H270" draw={draw} delay={0.4} />
      <Line d="M274 134H252" draw={draw} delay={0.55} dashed />
      <Line d="M66 150V190" draw={draw} delay={0.45} />
      <Line d="M206 150V190" draw={draw} delay={0.6} />
    </svg>
  )
}

export function RocPlate() {
  const draw = useDraw()
  const k = 5.25
  const X = (f) => 46 + f * 236
  const Y = (t) => 214 - t * 196
  const pts = Array.from({ length: 41 }, (_, i) => {
    const f = i / 40
    return [X(f), Y(1 - (1 - f) ** k)]
  })
  const d = `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}`
  const fr = 1 - 0.2 ** (1 / k)
  return (
    <svg viewBox="0 0 300 250" role="img" aria-label="Schematic ROC curve with area under the curve 0.84, and the chosen threshold marked at recall 0.80" className="w-full">
      <Arrows />
      <path d={`${d}L${X(1)} ${Y(0)}Z`} fill="url(#hatch)" opacity="0.55" />
      <motion.path d={`M${X(0)} ${Y(0)}L${X(1)} ${Y(1)}`} stroke={SOFT} strokeWidth="1" strokeDasharray="4 4" {...draw()} />
      <path d={`M${X(0)} ${Y(1) - 6}V${Y(0)}H${X(1) + 6}`} fill="none" stroke={INK} strokeWidth="1.3" />
      {[0, 0.5, 1].map((v) => (
        <g key={v} fontSize="10" fill={SOFT} style={{ fontVariantNumeric: 'tabular-nums' }}>
          <line x1={X(v)} x2={X(v)} y1={Y(0)} y2={Y(0) + 4} stroke={INK} />
          <text x={X(v)} y={Y(0) + 15} textAnchor="middle">{v}</text>
          <line x1={X(0) - 4} x2={X(0)} y1={Y(v)} y2={Y(v)} stroke={INK} />
          <text x={X(0) - 8} y={Y(v) + 3.5} textAnchor="end">{v}</text>
        </g>
      ))}
      <motion.path d={d} fill="none" stroke={INK} strokeWidth="2" {...draw(0.1)} />
      <line x1={X(fr)} x2={X(fr)} y1={Y(0)} y2={Y(0.8)} stroke={RED} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={X(0)} x2={X(fr)} y1={Y(0.8)} y2={Y(0.8)} stroke={RED} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx={X(fr)} cy={Y(0.8)} r="5" fill={RED} />
      <text x={X(fr) + 10} y={Y(0.8) + 16} fontSize="11" fontWeight="700" fill={INK}>recall 0.80</text>
      <text x={X(0.6)} y={Y(0.32)} fontSize="15" fontWeight="800" fill={INK} style={{ fontStretch: '115%' }}>AUC 0.84</text>
      <text x={X(0.5)} y="246" textAnchor="middle" fontSize="10" fill={SOFT}>False positive rate</text>
      <text transform={`translate(10 ${Y(0.5)}) rotate(-90)`} textAnchor="middle" fontSize="10" fill={SOFT}>True positive rate</text>
    </svg>
  )
}

function Cylinder({ x, y, w, h, label, sub, red, draw, delay }) {
  const ry = 7
  const stroke = red ? RED : INK
  return (
    <g>
      <motion.path
        d={`M${x} ${y}V${y + h}A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h}V${y}`}
        fill={red ? 'url(#hatch-red)' : 'var(--color-paper)'} stroke={stroke} strokeWidth="1.3" {...draw(delay)}
      />
      <motion.ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={ry} fill="var(--color-paper)" stroke={stroke} strokeWidth="1.3" {...draw(delay)} />
      <text x={x + w / 2} y={y + h + ry + 16} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>{label}</text>
      {sub && <text x={x + w / 2} y={y + h + ry + 29} textAnchor="middle" fontSize="9.5" fill={SOFT}>{sub}</text>}
    </g>
  )
}

export function PipelinePlate() {
  const draw = useDraw()
  return (
    <svg viewBox="0 0 360 250" role="img" aria-label="Pipeline: SigNoz traces into ClickHouse, aggregated hourly in SQL, loaded over JDBC by Informatica into the Greenplum data warehouse" className="w-full">
      <Arrows />
      <Box x={8} y={22} w={92} h={46} label="SigNoz" sub="OTel spans" draw={draw} />
      <Cylinder x={140} y={26} w={74} h={38} label="ClickHouse" sub="hourly SQL agg." draw={draw} delay={0.15} />
      <Box x={256} y={22} w={96} h={46} label="JDBC" sub="extract" draw={draw} delay={0.3} />
      <Box x={256} y={162} w={96} h={46} label="Informatica" sub="map + load" draw={draw} delay={0.45} />
      <Cylinder x={110} y={166} w={104} h={38} label="Data warehouse" sub="Greenplum" red draw={draw} delay={0.6} />

      <Line d="M100 45H136" draw={draw} delay={0.2} />
      <Line d="M214 45H252" draw={draw} delay={0.35} />
      <Line d="M304 68V158" draw={draw} delay={0.5} />
      <Line d="M256 185H220" draw={draw} delay={0.65} />

      <g transform="translate(54 150)">
        <circle r="20" fill="none" stroke={RED} strokeWidth="1.5" />
        <path d="M0 -12V0L8 5" fill="none" stroke={RED} strokeWidth="1.6" />
        <text y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} letterSpacing="0.06em">HOURLY</text>
      </g>
    </svg>
  )
}

function Wheel({ cx, cy, r, draw }) {
  return (
    <g className="rover-wheel" data-c={`${cx} ${cy}`}>
      <motion.circle cx={cx} cy={cy} r={r} fill="var(--color-paper)" stroke={INK} strokeWidth="1.6" {...draw(0.2)} />
      <circle cx={cx} cy={cy} r={r * 0.3} fill="none" stroke={INK} strokeWidth="1.2" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r + 5)} y2={cy + Math.sin(a) * (r + 5)} stroke={INK} strokeWidth="2" />
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2
        return <line key={i} x1={cx + Math.cos(a) * r * 0.3} y1={cy + Math.sin(a) * r * 0.3} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={INK} strokeWidth="0.9" />
      })}
    </g>
  )
}

function Callout({ n, x, y, tx, ty }) {
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={INK} strokeWidth="0.9" />
      <circle cx={x} cy={y} r="2.5" fill={INK} />
      <circle cx={tx} cy={ty} r="10" fill="var(--color-paper)" stroke={INK} strokeWidth="1.2" />
      <text x={tx} y={ty + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>{n}</text>
    </g>
  )
}

const still = () => ({})

export function RoverPlate() {
  const draw = still
  const svg = useRef(null)
  const A = [492, 118]
  const B = [616, 236]
  const step = [(B[0] - A[0]) / 5, (B[1] - A[1]) / 5]
  const DRIVE = 300

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: svg.current, start: 'top 90%', end: 'bottom 35%', scrub: 0.6 },
      })
      tl.from('.rover', { x: -DRIVE, duration: 1 }, 0)
      gsap.utils.toArray('.rover-wheel', svg.current).forEach((w) => {
        tl.from(w, { rotation: -(DRIVE / 30) * (180 / Math.PI), svgOrigin: w.dataset.c, duration: 1 }, 0)
      })
      tl.to('.rover-bucket', { x: step[0], y: step[1], duration: 0.12, repeat: 7 }, 0.75)
        .from('.rover-load', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.9 }, 0.8)
        .from('.rover-dust', { opacity: 0, scale: 0.4, transformOrigin: '50% 100%', stagger: 0.05, duration: 0.3 }, 0.8)
    })
  }, { scope: svg })

  return (
    <svg ref={svg} viewBox="0 0 760 300" role="img" aria-label="Side elevation of a lunar excavation rover: drive wheels, regolith hopper, sensor mast, and a bucket chain digging into the ground" className="w-full overflow-hidden">
      <Arrows />
      <defs>
        <clipPath id="hopper"><path d="M271 146L290.5 93H453.5L469 146Z" /></clipPath>
      </defs>
      <path d="M0 236H560Q590 236 600 248Q616 262 636 248Q646 236 676 236H760V300H0Z" fill="url(#hatch)" />
      <motion.path d="M0 236H560Q590 236 600 248Q616 262 636 248Q646 236 676 236H760" fill="none" stroke={INK} strokeWidth="1.6" {...draw()} />
      <g fill={RED}>
        {[[598, 230], [606, 224], [622, 226], [632, 231], [614, 218]].map(([x, y]) => (
          <rect key={x} className="rover-dust" x={x} y={y} width="3" height="3" />
        ))}
      </g>

      <g className="rover">
        <motion.path d="M250 146H500V188H250Z" fill="var(--color-paper)" stroke={INK} strokeWidth="1.6" {...draw(0.1)} />
        <motion.path d="M270 146L290 92H454L470 146" fill="var(--color-paper)" stroke={INK} strokeWidth="1.6" {...draw(0.2)} />
        <g clipPath="url(#hopper)">
          <rect className="rover-load" x="268" y="112" width="204" height="34" fill="url(#hatch-red)" />
        </g>

        <motion.path d="M330 92V46" stroke={INK} strokeWidth="1.6" {...draw(0.3)} />
        <rect x="316" y="30" width="30" height="16" fill="var(--color-paper)" stroke={INK} strokeWidth="1.4" />
        <circle cx="340" cy="38" r="4" fill={INK} />

        <Wheel cx={295} cy={204} r={30} draw={draw} />
        <Wheel cx={455} cy={204} r={30} draw={draw} />

        <path d={`M470 146L${A[0]} ${A[1]}M500 170L${A[0] + 14} ${A[1] + 14}`} stroke={INK} strokeWidth="1.6" />
        <motion.path d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`} stroke={RED} strokeWidth="2.4" {...draw(0.4)} />
        <motion.path d={`M${A[0] - 9} ${A[1] + 10}L${B[0] - 9} ${B[1] + 10}`} stroke={RED} strokeWidth="1.2" {...draw(0.5)} />
        {[0, 1, 2, 3, 4].map((k) => (
          <path
            key={k}
            className="rover-bucket"
            d={`M${A[0] + step[0] * k} ${A[1] + step[1] * k}l12 -12l8 8l-12 12z`}
            fill="var(--color-paper)"
            stroke={RED}
            strokeWidth="1.3"
          />
        ))}
        <circle cx={A[0]} cy={A[1]} r="7" fill="var(--color-paper)" stroke={RED} strokeWidth="1.6" />
        <circle cx={B[0]} cy={B[1]} r="7" fill="var(--color-paper)" stroke={RED} strokeWidth="1.6" />

        <Callout n="1" x={560} y={180} tx={640} ty={150} />
        <Callout n="2" x={380} y={106} tx={400} ty={56} />
        <Callout n="3" x={331} y={64} tx={250} ty={40} />
        <Callout n="4" x={455} y={204} tx={540} ty={276} />
      </g>

      <g fontSize="11.5" fill={INK}>
        <rect x="590" y="18" width="160" height="100" fill="var(--color-paper)" />
        <text x="600" y="34" fontWeight="700" letterSpacing="0.06em">KEY</text>
        <text x="600" y="54">1  Bucket chain</text>
        <text x="600" y="72">2  Regolith hopper</text>
        <text x="600" y="90">3  Sensor mast</text>
        <text x="600" y="108">4  Drive wheel</text>
      </g>
    </svg>
  )
}

export function GridPlate() {
  const draw = useDraw()
  const o = [150, 46]
  const P = (i, j, h = 0) => [o[0] + (i - j) * 22, o[1] + (i + j) * 12.5 - h * 22]
  const pt = (p) => p.map((v) => v.toFixed(1)).join(' ')
  const N = 7
  const grid = []
  for (let k = 0; k <= N; k++) {
    grid.push(`M${pt(P(k, 0))}L${pt(P(k, N))}`)
    grid.push(`M${pt(P(0, k))}L${pt(P(N, k))}`)
  }
  const blocks = [[1, 1, 2], [2, 1, 1], [1, 2, 1], [5, 1, 1], [4, 4, 3], [5, 4, 2], [2, 5, 1]]
  const cube = ([i, j, h]) => {
    const top = [P(i, j, h), P(i + 1, j, h), P(i + 1, j + 1, h), P(i, j + 1, h)]
    const left = [P(i, j + 1, h), P(i + 1, j + 1, h), P(i + 1, j + 1, 0), P(i, j + 1, 0)]
    const right = [P(i + 1, j, h), P(i + 1, j + 1, h), P(i + 1, j + 1, 0), P(i + 1, j, 0)]
    const poly = (ps) => ps.map(pt).join(' ')
    return { top: poly(top), left: poly(left), right: poly(right) }
  }
  const sorted = [...blocks].sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
  const route = [[0.5, 6.5], [0.5, 3.5], [3.5, 3.5], [3.5, 0.5], [6.5, 0.5]].map((c) => pt(P(c[0], c[1]))).join(' ')
  const goal = P(6.5, 0.5)
  return (
    <svg viewBox="0 0 300 250" role="img" aria-label="Isometric game level blockout with raised blocks and a player route to a goal flag" className="w-full">
      <motion.path d={grid.join('')} fill="none" stroke={SOFT} strokeWidth="0.8" {...draw()} />
      <motion.polyline points={route} fill="none" stroke={RED} strokeWidth="2" strokeDasharray="5 4" {...draw(0.5)} />
      {sorted.map((b) => {
        const c = cube(b)
        return (
          <g key={b.join()} stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
            <polygon points={c.left} fill="url(#hatch-iso)" />
            <polygon points={c.right} fill="var(--color-paper-deep)" />
            <polygon points={c.top} fill="var(--color-paper)" />
          </g>
        )
      })}
      <defs>
        <pattern id="hatch-iso" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="var(--color-paper)" />
          <line y2="5" stroke={SOFT} strokeWidth="0.8" />
        </pattern>
      </defs>
      <circle cx={P(0.5, 6.5)[0]} cy={P(0.5, 6.5)[1]} r="5" fill={INK} />
      <path d={`M${goal[0]} ${goal[1]}V${goal[1] - 30}`} stroke={INK} strokeWidth="1.6" />
      <path d={`M${goal[0]} ${goal[1] - 30}l18 6l-18 6z`} fill={RED} />
    </svg>
  )
}
