// Synthetic lunar height field, contoured with marching squares.
const COLS = 96
const ROWS = 72

const craters = [
  { x: 64, y: 44, r: 19, d: 1.5 },
  { x: 27, y: 25, r: 12, d: 1.1 },
  { x: 74, y: 13, r: 6.5, d: 0.6 },
  { x: 15, y: 57, r: 8, d: 0.7 },
  { x: 44, y: 63, r: 4.5, d: 0.4 },
  { x: 88, y: 64, r: 5, d: 0.45 },
]

function height(x, y) {
  let h = 0.014 * x - 0.008 * y
  h += 0.35 * Math.sin(x / 13) * Math.cos(y / 11)
  h += 0.18 * Math.sin((x + 2 * y) / 9)
  for (const c of craters) {
    const q = Math.hypot(x - c.x, y - c.y) / c.r
    if (q < 1) h -= c.d * (1 - q * q)
    h += c.d * 0.6 * Math.exp(-(((q - 1) / 0.24) ** 2))
  }
  return h
}

function field() {
  const f = []
  for (let j = 0; j <= ROWS; j++) {
    const row = []
    for (let i = 0; i <= COLS; i++) row.push(height(i, j))
    f.push(row)
  }
  return f
}

const lerp = (a, b, level) => (level - a) / (b - a)

function isoline(f, level, s) {
  const out = []
  const p = (x, y) => `${(x * s).toFixed(1)} ${(y * s).toFixed(1)}`
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const a = f[j][i], b = f[j][i + 1], c = f[j + 1][i + 1], d = f[j + 1][i]
      const idx = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)
      if (idx === 0 || idx === 15) continue
      const top = [i + lerp(a, b, level), j]
      const right = [i + 1, j + lerp(b, c, level)]
      const bottom = [i + lerp(d, c, level), j + 1]
      const left = [i, j + lerp(a, d, level)]
      const segs = {
        1: [[left, bottom]], 2: [[bottom, right]], 3: [[left, right]], 4: [[top, right]],
        5: [[left, top], [bottom, right]], 6: [[top, bottom]], 7: [[left, top]], 8: [[left, top]],
        9: [[top, bottom]], 10: [[left, bottom], [top, right]], 11: [[top, right]], 12: [[left, right]],
        13: [[bottom, right]], 14: [[left, bottom]],
      }[idx]
      for (const [u, v] of segs) out.push(`M${p(...u)}L${p(...v)}`)
    }
  }
  return out.join('')
}

export const SURVEY = { cols: COLS, rows: ROWS }

export function contours(scale = 5, interval = 0.16) {
  const f = field()
  let min = Infinity, max = -Infinity
  for (const row of f) for (const v of row) { min = Math.min(min, v); max = Math.max(max, v) }
  const lines = []
  let k = 0
  for (let level = Math.ceil(min / interval) * interval; level < max; level += interval, k++) {
    lines.push({ d: isoline(f, level, scale), index: k % 5 === 0 })
  }
  return lines
}
