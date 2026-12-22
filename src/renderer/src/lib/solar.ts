// Geometry of the Solar System view: where each body is at any moment, its orbit, how
// distances are squeezed to fit, and the camera. No drawing and no React here.
import { norm360 } from './astro'

export type Vec = [number, number, number]

export type SolarKey = 'sun' | 'moon' | 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'pluto'

export interface SolarBody {
  key: SolarKey
  /** Swiss Ephemeris number of the body as seen from the Earth (none for the Earth itself). */
  swe: number | null
  color: string
  /** Drawn radius in pixels: schematic, true sizes would be invisible next to the distances. */
  size: number
  /** One trip around the Sun (the Moon: around the Earth), days. */
  period: number
  /** Farthest it gets from the Earth, AU. */
  far: number
  /** How many past days of its path the Earth-centred view shows: enough for a retrograde loop. */
  trail: number
}

export const SOLAR_BODIES: SolarBody[] = [
  { key: 'sun', swe: 0, color: '#ffd873', size: 17, period: 0, far: 1.02, trail: 330 },
  { key: 'moon', swe: 1, color: '#d9d6cc', size: 3.2, period: 27.32, far: 0.003, trail: 24 },
  { key: 'mercury', swe: 2, color: '#b9aa98', size: 4.2, period: 87.97, far: 1.48, trail: 340 },
  { key: 'venus', swe: 3, color: '#f0d9a0', size: 6.2, period: 224.7, far: 1.74, trail: 560 },
  { key: 'earth', swe: null, color: '#5f9be0', size: 6.4, period: 365.26, far: 0, trail: 0 },
  { key: 'mars', swe: 4, color: '#e0714a', size: 5, period: 686.98, far: 2.68, trail: 760 },
  { key: 'jupiter', swe: 5, color: '#d9b38c', size: 12, period: 4332.6, far: 6.47, trail: 1100 },
  { key: 'saturn', swe: 6, color: '#e6cf9a', size: 10, period: 10759, far: 11.1, trail: 1100 },
  { key: 'uranus', swe: 7, color: '#9fdbe0', size: 8, period: 30687, far: 21.1, trail: 1100 },
  { key: 'neptune', swe: 8, color: '#6d8ff0', size: 7.8, period: 60190, far: 31.4, trail: 1100 },
  { key: 'pluto', swe: 9, color: '#c9b3a2', size: 3.4, period: 90560, far: 50.4, trail: 1100 }
]
export const BODY = Object.fromEntries(SOLAR_BODIES.map((b) => [b.key, b])) as Record<SolarKey, SolarBody>

/** Order of the states the engine returns (main/tools.ts, solarStates). */
const ORDER: SolarKey[] = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'moon']
const SLOT = Object.fromEntries(ORDER.map((k, i) => [k, i])) as Partial<Record<SolarKey, number>>

/** Range of dates shown (the ephemeris files cover a little more). */
export const MIN_JD = 2086308 // year 1000
export const MAX_JD = 2780263 // year 2900

const EPOCH = 2451545
export const STEP = 2 // days between stored states
const BLOCK = 64 // steps in a block
const ROW = ORDER.length * 6

type FetchStates = (start: number, step: number, count: number) => Promise<number[]>

/** Stored states, fetched in blocks of 128 days; moments in between follow a smooth curve through them. */
export class SolarTrack {
  private blocks = new Map<number, number[]>()
  private pending = new Set<number>()
  private fetchStates: FetchStates
  private onLoad: () => void
  private onError: (e: unknown) => void
  constructor(fetchStates: FetchStates, onLoad: () => void, onError: (e: unknown) => void = () => {}) {
    this.fetchStates = fetchStates
    this.onLoad = onLoad
    this.onError = onError
  }

  /** Makes sure the states of a span are here or on their way. */
  want(from: number, to: number): void {
    const a = Math.floor((from - EPOCH) / STEP / BLOCK)
    const b = Math.floor((to - EPOCH) / STEP / BLOCK)
    for (let i = a; i <= b; i++) {
      if (this.blocks.has(i) || this.pending.has(i)) continue
      this.pending.add(i)
      // One more than a block, so that every moment has both of its neighbours in one.
      this.fetchStates(EPOCH + i * BLOCK * STEP, STEP, BLOCK + 1)
        .then((s) => {
          this.pending.delete(i)
          this.blocks.set(i, s)
          if (this.blocks.size > 40) this.blocks.delete([...this.blocks.keys()].reduce((far, k) => (Math.abs(k - i) > Math.abs(far - i) ? k : far), i))
          this.onLoad()
        })
        .catch((e) => {
          this.pending.delete(i)
          this.onError(e)
        })
    }
  }

  has(jd: number): boolean {
    return this.blocks.has(Math.floor((jd - EPOCH) / STEP / BLOCK))
  }

  /** Position and velocity: from the Sun, or from the Earth for the Moon. Null while loading. */
  state(key: SolarKey, jd: number): { r: Vec; v: Vec } | null {
    if (key === 'sun') return { r: [0, 0, 0], v: [0, 0, 0] }
    const k = Math.floor((jd - EPOCH) / STEP)
    const b = Math.floor(k / BLOCK)
    const data = this.blocks.get(b)
    if (!data) return null
    const at = (k - b * BLOCK) * ROW + SLOT[key]! * 6
    const u = (jd - EPOCH) / STEP - k
    const u2 = u * u
    const u3 = u2 * u
    const r: Vec = [0, 0, 0]
    const v: Vec = [0, 0, 0]
    for (let i = 0; i < 3; i++) {
      const p0 = data[at + i]
      const p1 = data[at + ROW + i]
      const m0 = data[at + 3 + i] * STEP
      const m1 = data[at + ROW + 3 + i] * STEP
      r[i] = (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * p1 + (u3 - u2) * m1
      v[i] = ((6 * u2 - 6 * u) * (p0 - p1) + (3 * u2 - 4 * u + 1) * m0 + (3 * u2 - 2 * u) * m1) / STEP
    }
    return { r, v }
  }

  /** Position from the Earth. */
  fromEarth(key: SolarKey, jd: number): Vec | null {
    const s = this.state(key, jd)
    if (!s || key === 'moon') return s && s.r
    const e = this.state('earth', jd)
    return e && sub(s.r, e.r)
  }

  /** Position from the Sun. */
  fromSun(key: SolarKey, jd: number): Vec | null {
    const s = this.state(key, jd)
    if (!s || key !== 'moon') return s && s.r
    const e = this.state('earth', jd)
    return e && [s.r[0] + e.r[0], s.r[1] + e.r[1], s.r[2] + e.r[2]]
  }
}

export const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const len = (a: Vec) => Math.hypot(a[0], a[1], a[2])
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const mul = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k, a[2] * k]

export const eclLon = (p: Vec) => norm360((Math.atan2(p[1], p[0]) * 180) / Math.PI)

const GM_SUN = 0.01720209895 ** 2 // AU³/day²

/** The ellipse a planet is on at this moment, as points around the Sun (it passes through the planet). */
export function orbitOf(r: Vec, v: Vec, points = 180): Vec[] {
  const h = cross(r, v)
  const rl = len(r)
  const vh = cross(v, h)
  const ecc: Vec = [vh[0] / GM_SUN - r[0] / rl, vh[1] / GM_SUN - r[1] / rl, vh[2] / GM_SUN - r[2] / rl]
  const e = len(ecc)
  const a = 1 / (2 / rl - dot(v, v) / GM_SUN)
  const p = e > 1e-8 ? mul(ecc, 1 / e) : mul(r, 1 / rl)
  const q = mul(cross(h, p), 1 / len(h))
  const b = a * Math.sqrt(Math.max(0, 1 - e * e))
  return Array.from({ length: points + 1 }, (_, i) => {
    const E = (i / points) * 2 * Math.PI
    const x = a * (Math.cos(E) - e)
    const y = b * Math.sin(E)
    return [p[0] * x + q[0] * y, p[1] * x + q[1] * y, p[2] * x + q[2] * y] as Vec
  })
}

/** Exponent that squeezes distances so Mercury and Pluto fit one picture; 1 keeps true proportions. */
export const SQUEEZE = 0.45
/** Moves a point along its own direction to its squeezed distance: directions stay exact. */
export function squeeze(p: Vec, exp: number): Vec {
  const d = len(p)
  return d < 1e-9 ? [0, 0, 0] : mul(p, d ** (exp - 1))
}

export interface Camera {
  /** Degrees around the pole of the ecliptic. */
  yaw: number
  /** Height above the ecliptic plane, degrees: 90 looks straight down. */
  pitch: number
}
export interface Projected {
  x: number
  y: number
  /** Distance behind the centre (negative: nearer to the viewer). */
  depth: number
}

/** Rotates a point into the camera's axes: x to the right, y up, depth away from the viewer. */
export function rotate(p: Vec, cam: Camera): Projected {
  const a = (cam.yaw * Math.PI) / 180
  const e = (cam.pitch * Math.PI) / 180
  const x = p[0] * Math.cos(a) - p[1] * Math.sin(a)
  const y = p[0] * Math.sin(a) + p[1] * Math.cos(a)
  return { x, y: y * Math.sin(e) + p[2] * Math.cos(e), depth: y * Math.cos(e) - p[2] * Math.sin(e) }
}

const RING_POLE: [number, number] = [79.53, 61.95] // Saturn's north pole, ecliptic longitude and latitude
/** Unit circle in the plane of Saturn's rings. */
export const RING_CIRCLE: Vec[] = (() => {
  const l = (RING_POLE[0] * Math.PI) / 180
  const b = (RING_POLE[1] * Math.PI) / 180
  const n: Vec = [Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b)]
  const u: Vec = [-Math.sin(l), Math.cos(l), 0]
  const w = cross(n, u)
  return Array.from({ length: 73 }, (_, i) => {
    const t = (i / 72) * 2 * Math.PI
    return [u[0] * Math.cos(t) + w[0] * Math.sin(t), u[1] * Math.cos(t) + w[1] * Math.sin(t), u[2] * Math.cos(t) + w[2] * Math.sin(t)] as Vec
  })
})()
