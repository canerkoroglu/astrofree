// "Güneş Sistemi": the planets at a chosen moment in a view that can be turned by hand.
// From the Sun it shows the orbits; from the Earth, the sign each planet is seen in and the
// loop it draws while retrograde. Drawn on a plain canvas, and only when something changes.
import ModalClose from './ModalClose'
import Select from './Select'
import DateTimeField from './DateTimeField'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { TzSpec } from '@shared/types'
import { glyph, POINT, signGlyph, SIGNS, splitDeg } from '../lib/astro'
import { getLang, t, weekdays } from '../lib/i18n'
import { M } from '../lib/meanings'
import { BODY, eclLon, len, MAX_JD, MIN_JD, orbitOf, RING_CIRCLE, rotate, SOLAR_BODIES, SolarTrack, squeeze, SQUEEZE, type Camera, type Projected, type SolarKey, type Vec } from '../lib/solar'
import { jdToLocal, julday, localToJd, nowJd } from '../lib/time'
import { useThrottled } from '../lib/useThrottled'

type Center = 'sun' | 'earth'

const AU_KM = 149.5978707 // million km
const SPEEDS = [
  { days: 1, label: 'saniyede 1 gün' },
  { days: 7, label: 'saniyede 1 hafta' },
  { days: 30, label: 'saniyede 1 ay' },
  { days: 365, label: 'saniyede 1 yıl' }
]
const ELEMENT_COLOR = { fire: '#f07a5f', earth: '#6cc06a', air: '#e6b84a', water: '#6fa8f0' } as const
const HOME: Record<Center, Camera> = { sun: { yaw: -20, pitch: 34 }, earth: { yaw: -90, pitch: 62 } }
const MOON_RADIUS = 0.42 // where the Moon is drawn: at its true distance it would touch the Earth
const MAX_ZOOM = 60

// Stars scattered evenly over the whole sphere (fixed, so they turn with the view).
const STARS = Array.from({ length: 420 }, (_, i) => {
  const z = 1 - (2 * (i + 0.5)) / 420
  const a = i * 2.399963 + ((i * 7919) % 97) / 40
  const r = Math.sqrt(1 - z * z)
  return { p: [r * Math.cos(a), r * Math.sin(a), z] as Vec, s: 0.4 + ((i * 31) % 10) / 12, o: 0.2 + ((i * 17) % 10) / 15 }
})

/** `#rrggbb` mixed towards black (k < 0) or white (k > 0). */
const shade = (hex: string, k: number) => {
  const to = k < 0 ? 0 : 255
  const a = Math.abs(k)
  const c = [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - a) + to * a))
  return `rgb(${c.join(',')})`
}
const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))

export default function SolarSystem({
  startJd,
  chart,
  tz,
  lon,
  sidMode,
  onClose
}: {
  startJd: number
  /** The open chart's own moment, offered as a jump. */
  chart: { name: string; jd: number; event: boolean } | null
  tz: TzSpec
  lon: number
  sidMode: number | null
  onClose: () => void
}) {
  const [center, setCenter] = useState<Center>('sun')
  const [trueScale, setTrueScale] = useState(false)
  const [selected, setSelected] = useState<SolarKey>('mercury')
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(7)
  const [jd, setJd] = useState(() => clamp(startJd, MIN_JD, MAX_JD))
  const [hover, setHover] = useState<SolarKey | null>(null)
  const [error, setError] = useState('')
  const [seen, setSeen] = useState<{ jd: number; ayanamsa: number; bodies: Record<number, { lon: number; speed: number; dist: number }> } | null>(null)

  const nameOf = (k: SolarKey) => (k === 'earth' ? t('Dünya') : POINT[k].name)
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduce = useRef(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
  // What a frame needs, outside React so that turning and playing do not re-render the window.
  const live = useRef({ jd, cam: { ...HOME.sun }, zoom: 1, toEarth: 0, exp: SQUEEZE, raf: 0, spots: [] as { key: SolarKey; x: number; y: number; r: number }[] })
  const drawRef = useRef<() => void>(() => {})
  const redraw = useCallback(() => {
    if (!live.current.raf)
      live.current.raf = requestAnimationFrame(() => {
        live.current.raf = 0
        drawRef.current()
      })
  }, [])
  const [, setLoads] = useState(0) // the text beside the picture also waits for the positions
  const track = useMemo(() => new SolarTrack(window.astro.tools.solar, () => setLoads((n) => n + 1), (e) => setError(String((e as Error)?.message ?? e))), [])

  const goTo = useCallback(
    (x: number) => {
      const at = clamp(x, MIN_JD, MAX_JD)
      live.current.jd = at
      setJd(at)
      redraw()
    },
    [redraw]
  )

  // Signs, speed and distance as seen from the Earth: the same calculation the charts use.
  const readJd = useThrottled(jd, 250)
  useEffect(() => {
    let alive = true
    window.astro
      .compute([{ jdUT: readJd, lat: 0, lon: 0, houseSystem: 'W', sidMode, bodies: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }])
      .then(([r]) => alive && !r.error && setSeen({ jd: readJd, ayanamsa: r.ayanamsa, bodies: Object.fromEntries(r.bodies.map((b) => [b.id, b])) }))
      .catch((e) => alive && setError(String(e)))
    return () => {
      alive = false
    }
  }, [readJd, sidMode])

  // Playing: the clock runs by real time, and waits where positions are still being worked out.
  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    let shown = 0
    let id = requestAnimationFrame(function step(now) {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const at = live.current.jd + dt * speed
      track.want(at, at + speed * 3 + 8)
      if (at >= MAX_JD) return setPlaying(false)
      if (track.has(at)) {
        live.current.jd = at
        if (now - shown > 120) {
          shown = now
          setJd(at)
        }
        redraw()
      }
      id = requestAnimationFrame(step)
    })
    return () => {
      cancelAnimationFrame(id)
      setJd(live.current.jd)
    }
  }, [playing, speed, track, redraw])

  // Glide between the two centres, the two scales and the zoom that suits them. A new wish joins
  // the ones still under way, and turning or zooming by hand gives up only that part of the glide.
  const run = useRef(0)
  const goal = useRef<Partial<{ toEarth: number; exp: number; zoom: number; cam: Camera }>>({})
  const glide = useCallback(
    (to: typeof goal.current) => {
      const s = live.current
      const g = (goal.current = { ...goal.current, ...to })
      const from = { toEarth: s.toEarth, exp: s.exp, zoom: s.zoom, cam: { ...s.cam } }
      const me = ++run.current
      const t0 = performance.now()
      const step = (now: number) => {
        if (run.current !== me) return
        const k = reduce.current ? 1 : ease(clamp((now - t0) / 800, 0, 1))
        const mix = (a: number, b: number) => a + (b - a) * k
        if (g.toEarth !== undefined) s.toEarth = mix(from.toEarth, g.toEarth)
        if (g.exp !== undefined) s.exp = mix(from.exp, g.exp)
        if (g.zoom !== undefined) s.zoom = from.zoom * (g.zoom / from.zoom) ** k
        if (g.cam) s.cam = { yaw: mix(from.cam.yaw, g.cam.yaw), pitch: mix(from.cam.pitch, g.cam.pitch) }
        redraw()
        if (k < 1) requestAnimationFrame(step)
        else goal.current = {}
      }
      requestAnimationFrame(step)
    },
    [redraw]
  )

  /** Zoom at which a body's whole path around the Earth fits inside the ring of signs. */
  const fit = (k: SolarKey, exp: number) => {
    if (k === 'earth') return 1
    const reach = k === 'moon' ? MOON_RADIUS : BODY[k].far ** exp
    return clamp((BODY.pluto.far ** exp * 0.86) / (reach * 1.12), 1, MAX_ZOOM)
  }
  const choose = (k: SolarKey) => {
    setSelected(k)
    if (center === 'earth') glide({ zoom: fit(k, trueScale ? 1 : SQUEEZE) })
  }
  const changeCenter = (c: Center) => {
    const k = c === 'earth' && selected === 'earth' ? 'mercury' : selected
    setSelected(k)
    setCenter(c)
    glide({ toEarth: c === 'earth' ? 1 : 0, zoom: c === 'earth' ? fit(k, trueScale ? 1 : SQUEEZE) : 1, cam: HOME[c] })
  }
  const changeScale = (on: boolean) => {
    setTrueScale(on)
    glide({ exp: on ? 1 : SQUEEZE, zoom: center === 'earth' ? fit(selected, on ? 1 : SQUEEZE) : 1 })
  }

  drawRef.current = () => {
    const el = canvas.current
    const g = el?.getContext('2d')
    if (!el || !g) return
    const W = el.clientWidth
    const H = el.clientHeight
    if (!W || !H) return
    const dpr = window.devicePixelRatio || 1
    if (el.width !== Math.round(W * dpr) || el.height !== Math.round(H * dpr)) {
      el.width = Math.round(W * dpr)
      el.height = Math.round(H * dpr)
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    const { jd: at, cam, zoom, toEarth, exp } = live.current
    g.fillStyle = '#070b1a'
    g.fillRect(0, 0, W, H)

    // Stars, far enough away not to move with the zoom.
    const reach = Math.hypot(W, H) * 0.56
    for (const s of STARS) {
      const q = rotate(s.p, cam)
      if (q.depth < 0) continue
      g.globalAlpha = s.o
      g.fillStyle = '#fff'
      g.beginPath()
      g.arc(W / 2 + q.x * reach, H / 2 - q.y * reach, s.s, 0, 7)
      g.fill()
    }
    g.globalAlpha = 1

    const trailOf = BODY[selected]
    track.want(at - (toEarth > 0 ? trailOf.trail : 0), at + 8)
    const earth = track.fromSun('earth', at)
    if (!earth) return

    const extent = (toEarth * BODY.pluto.far + (1 - toEarth) * 42) ** exp
    const scale = (Math.min(W * 0.47, H * (0.47 * toEarth + 0.62 * (1 - toEarth))) / extent) * zoom
    const lens = extent * 5
    const project = (p: Vec): Projected & { f: number } => {
      const q = rotate(p, cam)
      // Gentle perspective, flattened when zoomed in so that nothing passes behind the viewer.
      const f = lens / Math.max(lens * 0.3, lens + q.depth)
      return { x: W / 2 + q.x * scale * f, y: H / 2 - q.y * scale * f, depth: q.depth, f }
    }
    const from = [earth[0] * toEarth, earth[1] * toEarth, earth[2] * toEarth]
    const place = (p: Vec) => squeeze([p[0] - from[0], p[1] - from[1], p[2] - from[2]], exp)
    const line = (pts: { x: number; y: number }[]) => {
      g.beginPath()
      pts.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)))
      g.stroke()
    }

    // Orbits (they belong to the Sun-centred view and fade out of the other one).
    if (toEarth < 1)
      for (const b of SOLAR_BODIES) {
        if (b.key === 'sun' || b.key === 'moon') continue
        const s = track.state(b.key, at)
        if (!s) continue
        const on = b.key === selected || b.key === hover
        g.globalAlpha = (1 - toEarth) * (on ? 0.95 : 0.4)
        g.strokeStyle = b.color
        g.lineWidth = on ? 1.8 : 1
        line(orbitOf(s.r, s.v).map((p) => project(place(p))))
      }
    g.globalAlpha = 1

    // The ring of signs, around the Earth: a direction, so it keeps its size at any zoom.
    const shift = sidMode !== null && seen ? seen.ayanamsa : 0
    const ringR = extent / zoom
    const onRing = (deg: number, k: number) => {
      const a = ((deg + shift) * Math.PI) / 180
      return project([Math.cos(a) * ringR * k, Math.sin(a) * ringR * k, 0])
    }
    if (toEarth > 0.02) {
      const inner = 0.9
      SIGNS.forEach((s, i) => {
        const arc = (k: number) => Array.from({ length: 11 }, (_, j) => onRing(i * 30 + j * 3, k))
        const color = ELEMENT_COLOR[s.element]
        g.globalAlpha = toEarth * 0.2
        g.fillStyle = color
        g.beginPath()
        ;[...arc(1), ...arc(inner).reverse()].forEach((p, j) => (j ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)))
        g.fill()
        g.globalAlpha = toEarth * 0.5
        g.strokeStyle = color
        g.lineWidth = 1
        line(arc(inner))
        line([onRing(i * 30, inner), onRing(i * 30, 1)])
        const m = onRing(i * 30 + 15, 0.95)
        g.globalAlpha = toEarth
        g.fillStyle = color
        g.font = '15px "Noto Sans Symbols 2", "Noto Sans Symbols", sans-serif'
        g.textAlign = 'center'
        g.textBaseline = 'middle'
        g.fillText(signGlyph(i), m.x, m.y)
      })
      g.globalAlpha = 1
    }

    // The chosen body's recent path around the Earth; the backward stretches in red.
    if (toEarth > 0.02 && trailOf.trail) {
      const n = 220
      let prev: { p: { x: number; y: number }; lon: number } | null = null
      for (let i = 0; i <= n; i++) {
        const when = at - trailOf.trail * (1 - i / n)
        const e = track.fromEarth(selected, when)
        if (!e) {
          prev = null
          continue
        }
        const d = selected === 'moon' ? squeeze(e, 0).map((x) => x * MOON_RADIUS) as Vec : squeeze(e, exp)
        const cur = { p: project(d), lon: eclLon(e) }
        if (prev) {
          const back = ((cur.lon - prev.lon + 540) % 360) - 180 < 0
          g.globalAlpha = toEarth * (0.2 + 0.75 * (i / n))
          g.strokeStyle = back ? '#ff6b6b' : trailOf.color
          g.lineWidth = back ? 2.6 : 1.7
          g.lineCap = 'round'
          line([prev.p, cur.p])
        }
        prev = cur
      }
      g.globalAlpha = 1
    }

    // Bodies, farthest first.
    const spots = SOLAR_BODIES.map((b) => {
      let world: Vec | null
      if (b.key === 'moon') {
        const m = track.state('moon', at)
        const e = place(earth)
        const u = m && squeeze(m.r, 0)
        // Beside the Earth in the Sun's view it is drawn closer in.
        const k = MOON_RADIUS * (toEarth + (1 - toEarth) * 0.34) * (exp > 0.6 ? Math.max(1 / zoom, 0.12) * 2 : 1)
        world = u && [e[0] + u[0] * k, e[1] + u[1] * k, e[2] + u[2] * k]
      } else {
        const p = track.fromSun(b.key, at)
        world = p && place(p)
      }
      if (!world) return null
      const q = project(world)
      return { b, world, ...q, r: b.size * clamp(zoom ** 0.3, 0.7, 2) * clamp(q.f, 0.6, 1.5) }
    })
      .filter((x) => x !== null)
      .sort((a, b) => b.depth - a.depth)

    // The line of sight that gives the chosen planet its sign.
    if (toEarth > 0.5) {
      const me = spots.find((s) => s.b.key === selected)
      const c = spots.find((s) => s.b.key === 'earth')
      const p = track.fromEarth(selected, at)
      if (me && c && p && selected !== 'earth') {
        g.globalAlpha = (toEarth - 0.5) * 1.4
        g.strokeStyle = '#ffffff'
        g.lineWidth = 1
        g.setLineDash([4, 5])
        line([c, onRing(eclLon(p) - shift, 0.9)])
        g.setLineDash([])
        g.globalAlpha = 1
      }
    }

    const ringHalf = (s: (typeof spots)[number], front: boolean) => {
      const c = RING_CIRCLE.map((p) => rotate(p, cam))
      for (const [k, w, a] of [
        [1.45, 0.2, 0.55],
        [1.75, 0.26, 0.85],
        [2.12, 0.2, 0.6]
      ]) {
        g.globalAlpha = a
        g.strokeStyle = s.b.color
        g.lineWidth = s.r * w
        g.lineCap = 'butt'
        g.beginPath()
        let pen = false
        c.forEach((p) => {
          if (p.depth <= 0 !== front) return (pen = false)
          const x = s.x + p.x * s.r * k
          const y = s.y - p.y * s.r * k
          if (pen) g.lineTo(x, y)
          else g.moveTo(x, y)
          pen = true
        })
        g.stroke()
      }
      g.globalAlpha = 1
    }

    for (const s of spots) {
      const { b, x, y, r } = s
      if (x < -60 || y < -60 || x > W + 60 || y > H + 60) continue
      if (b.key === 'sun') {
        const glow = g.createRadialGradient(x, y, r * 0.5, x, y, r * 4.2)
        glow.addColorStop(0, 'rgba(255,205,96,0.75)')
        glow.addColorStop(0.35, 'rgba(255,170,60,0.22)')
        glow.addColorStop(1, 'rgba(255,150,40,0)')
        g.fillStyle = glow
        g.beginPath()
        g.arc(x, y, r * 4.2, 0, 7)
        g.fill()
        const disc = g.createRadialGradient(x, y, 0, x, y, r)
        disc.addColorStop(0, '#fffbe6')
        disc.addColorStop(0.6, '#ffe08a')
        disc.addColorStop(1, '#ffb23e')
        g.fillStyle = disc
        g.beginPath()
        g.arc(x, y, r, 0, 7)
        g.fill()
      } else {
        if (b.key === 'saturn') ringHalf(s, false)
        // Lit from where the Sun stands: to the side, behind the planet or in front of it.
        const o = place([0, 0, 0])
        const l = rotate(squeeze([o[0] - s.world[0], o[1] - s.world[1], o[2] - s.world[2]], 0), cam)
        const ball = g.createRadialGradient(x + l.x * r * 0.6, y - l.y * r * 0.6, 0, x + l.x * r * 0.25, y - l.y * r * 0.25, r * 1.5)
        const day = l.depth > 0.3 ? -0.3 * l.depth : 0
        ball.addColorStop(0, shade(b.color, day < 0 ? day : 0.35))
        ball.addColorStop(0.45, shade(b.color, day))
        ball.addColorStop(1, shade(b.color, -0.86))
        g.save()
        g.beginPath()
        g.arc(x, y, r, 0, 7)
        g.clip()
        g.fillStyle = ball
        g.fillRect(x - r, y - r, r * 2, r * 2)
        if (b.key === 'jupiter') {
          g.fillStyle = 'rgba(120,70,40,0.28)'
          for (const [k, h] of [
            [-0.52, 0.16],
            [-0.14, 0.2],
            [0.3, 0.2],
            [0.66, 0.12]
          ])
            g.fillRect(x - r, y + k * r, r * 2, h * r)
        }
        g.restore()
        if (b.key === 'saturn') ringHalf(s, true)
      }
      if (b.key === selected || b.key === hover) {
        g.strokeStyle = '#ffffff'
        g.globalAlpha = b.key === selected ? 0.95 : 0.5
        g.lineWidth = 1.4
        g.beginPath()
        g.arc(x, y, r * (b.key === 'saturn' ? 2.4 : 1) + 5, 0, 7)
        g.stroke()
        g.globalAlpha = 1
      }
    }

    // Names: the chosen one first, then the big ones; a name that would cover another is left out.
    g.font = '600 12.5px "Public Sans Variable", "Public Sans", system-ui, sans-serif'
    g.textAlign = 'left'
    g.textBaseline = 'middle'
    const boxes: { x: number; y: number; w: number }[] = []
    const rank = (k: SolarKey) => (k === selected ? 100 : k === hover ? 90 : k === 'moon' ? 0 : BODY[k].size)
    for (const s of [...spots].sort((a, b) => rank(b.b.key) - rank(a.b.key))) {
      if (s.x < 0 || s.y < 0 || s.x > W || s.y > H) continue
      const name = nameOf(s.b.key)
      const w = g.measureText(name).width
      const gap = s.r * (s.b.key === 'saturn' ? 2.3 : 1) + 8
      const tries = [
        [s.x + gap, s.y],
        [s.x - gap - w, s.y],
        [s.x - w / 2, s.y - gap - 5],
        [s.x - w / 2, s.y + gap + 5]
      ]
      const spot = tries.find(
        ([tx, ty]) =>
          tx > 4 && tx + w < W - 4 && ty > 10 && ty < H - 10 &&
          !boxes.some((o) => tx < o.x + o.w + 6 && tx + w + 6 > o.x && Math.abs(ty - o.y) < 15) &&
          !spots.some((o) => o !== s && o.x > tx - o.r && o.x < tx + w + o.r && Math.abs(o.y - ty) < o.r + 6)
      )
      if (!spot) continue
      boxes.push({ x: spot[0], y: spot[1], w })
      g.lineWidth = 3
      g.strokeStyle = 'rgba(7,11,26,0.85)'
      g.lineJoin = 'round'
      g.strokeText(name, spot[0], spot[1])
      g.fillStyle = s.b.key === selected ? '#ffffff' : 'rgba(226,231,250,0.82)'
      g.fillText(name, spot[0], spot[1])
    }
    live.current.spots = spots.map((s) => ({ key: s.b.key, x: s.x, y: s.y, r: s.r })).reverse()
  }

  useEffect(redraw) // after every render: new language, selection, size of the panel…
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    el.focus({ preventScroll: true })
    const ro = new ResizeObserver(redraw)
    ro.observe(el)
    // React's own wheel listener cannot stop the page from scrolling.
    const wheel = (e: WheelEvent) => {
      e.preventDefault()
      delete goal.current.zoom
      live.current.zoom = clamp(live.current.zoom * Math.exp(-e.deltaY * 0.0016), 0.6, MAX_ZOOM)
      redraw()
    }
    el.addEventListener('wheel', wheel, { passive: false })
    const s = live.current
    return () => {
      ro.disconnect()
      el.removeEventListener('wheel', wheel)
      cancelAnimationFrame(s.raf)
      s.raf = 0
      run.current++
    }
  }, [redraw])

  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const under = (e: { clientX: number; clientY: number }) => {
    const box = canvas.current!.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    let best: { key: SolarKey; d: number } | null = null
    for (const s of live.current.spots) {
      const d = Math.hypot(s.x - x, s.y - y) - s.r
      if (d < 10 && (!best || d < best.d)) best = { key: s.key, d }
    }
    return best?.key ?? null
  }
  const turn = (yaw: number, pitch: number) => {
    delete goal.current.cam
    const c = live.current.cam
    live.current.cam = { yaw: c.yaw + yaw, pitch: clamp(c.pitch + pitch, -90, 90) }
    redraw()
  }
  const zoomBy = (k: number) => {
    delete goal.current.zoom
    live.current.zoom = clamp(live.current.zoom * k, 0.6, MAX_ZOOM)
    redraw()
  }
  const onKey = (e: React.KeyboardEvent) => {
    const act: Record<string, () => void> = {
      ArrowLeft: () => turn(-6, 0),
      ArrowRight: () => turn(6, 0),
      ArrowUp: () => turn(0, 5),
      ArrowDown: () => turn(0, -5),
      '+': () => zoomBy(1.2),
      '=': () => zoomBy(1.2),
      '-': () => zoomBy(1 / 1.2),
      ' ': () => setPlaying((p) => !p)
    }
    if (!act[e.key] || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault()
    e.stopPropagation()
    act[e.key]()
  }

  // ---- text beside the picture ----
  const local = jdToLocal(jd, tz, lon)
  const weekday = weekdays()[(julday(local.y, local.m, local.d, 12) + 1) % 7]
  const num = (x: number, digits: number) => x.toLocaleString(getLang(), { maximumFractionDigits: digits, minimumFractionDigits: digits })
  const m = M()
  const body = BODY[selected]
  const view = body.swe !== null ? seen?.bodies[body.swe] : undefined
  const sunDist = (() => {
    const p = selected === 'sun' ? null : track.fromSun(selected, jd)
    return p ? len(p) : null
  })()
  const distance = (au: number) =>
    au < 0.01
      ? t('{n} bin km', { n: num(Math.round(au * AU_KM * 1000), 0) })
      : t('{n} milyon km', { n: num(au * AU_KM, au < 2 ? 1 : 0) })
  const lap = (days: number) => (days < 700 ? t('{n} gün', { n: num(days, 0) }) : t('{n} yıl', { n: num(days / 365.25, days < 20000 ? 1 : 0) }))
  const signOf = (l: number) => {
    const s = splitDeg(l)
    return { ...SIGNS[s.sign], deg: s.deg }
  }
  const caption =
    center === 'earth'
      ? t('Çizgi, seçili gezegenin hangi burçta göründüğünü gösterir. İzi son dönemdeki yoludur; kırmızı bölümde geri (retro) gidiyor görünür.')
      : trueScale
        ? t('Uzaklıklar gerçek oranında; iç gezegenler için yakınlaştırın. Gezegenlerin boyutu temsilidir.')
        : t('Yönler gerçektir; uzaklıklar ekrana sığması için sıkıştırıldı. Gezegenlerin boyutu temsilidir.')

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="modal wide solar-modal" role="dialog" aria-label={t('Güneş Sistemi')}>
        <ModalClose onClose={onClose} />
        <header className="solar-head">
          <div>
            <h2>{t('Güneş Sistemi')}</h2>
            <p className="muted small">{t('Sürükleyerek döndürün, tekerlekle yakınlaşın, gezegene tıklayın.')}</p>
          </div>
          <div className="seg" role="radiogroup" aria-label={t('Bakış')}>
            <button role="radio" aria-checked={center === 'sun'} className={center === 'sun' ? 'on' : ''} onClick={() => changeCenter('sun')}>
              {t('Güneş merkezli')}
            </button>
            <button role="radio" aria-checked={center === 'earth'} className={center === 'earth' ? 'on' : ''} onClick={() => changeCenter('earth')}>
              {t('Dünya merkezli')}
            </button>
          </div>
        </header>

        {error && <p className="error small">{error}</p>}

        <div className="solar-grid">
          <section className="solar-stage">
            <div className="solar-view">
              <canvas
                ref={canvas}
                tabIndex={0}
                role="img"
                aria-label={t('Gezegenlerin üç boyutlu görünümü; ok tuşlarıyla döndürülür, + ve − ile yakınlaşılır')}
                onKeyDown={onKey}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId)
                  drag.current = { x: e.clientX, y: e.clientY, moved: false }
                }}
                onPointerMove={(e) => {
                  const d = drag.current
                  if (!d) return setHover(under(e))
                  const dx = e.clientX - d.x
                  const dy = e.clientY - d.y
                  if (!d.moved && Math.hypot(dx, dy) < 4) return
                  drag.current = { x: e.clientX, y: e.clientY, moved: true }
                  turn(dx * 0.35, dy * 0.3)
                }}
                onPointerUp={(e) => {
                  const k = drag.current && !drag.current.moved ? under(e) : null
                  drag.current = null
                  if (k && !(center === 'earth' && k === 'earth')) choose(k)
                }}
                onPointerCancel={() => (drag.current = null)}
                onPointerLeave={() => setHover(null)}
                style={{ cursor: hover ? 'pointer' : 'grab' }}
              />
              <div className="solar-zoom">
                <button onClick={() => zoomBy(1.35)} aria-label={t('Yakınlaştır')} title={t('Yakınlaştır')}>
                  +
                </button>
                <button onClick={() => zoomBy(1 / 1.35)} aria-label={t('Uzaklaştır')} title={t('Uzaklaştır')}>
                  −
                </button>
                <button
                  onClick={() => glide({ zoom: center === 'earth' ? fit(selected, trueScale ? 1 : SQUEEZE) : 1, cam: HOME[center] })}
                  aria-label={t('Görünümü sıfırla')}
                  title={t('Görünümü sıfırla')}
                >
                  ⟲
                </button>
              </div>
            </div>
            <div className="solar-bar">
              <button className="night-play" onClick={() => setPlaying(!playing)} aria-label={playing ? t('Durdur') : t('Oynat')}>
                {playing ? '❚❚' : '▶'}
              </button>
              <Select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label={t('Hız')}>
                {SPEEDS.map((s) => (
                  <option key={s.days} value={s.days}>
                    {t(s.label)}
                  </option>
                ))}
              </Select>
              <button className="ghost-icon" onClick={() => goTo(jd - 1)} aria-label={t('1 gün geri')} title={t('1 gün geri')}>
                ‹
              </button>
              <DateTimeField value={local} onChange={(l) => (setPlaying(false), goTo(localToJd(l, tz, lon)))} />
              <button className="ghost-icon" onClick={() => goTo(jd + 1)} aria-label={t('1 gün ileri')} title={t('1 gün ileri')}>
                ›
              </button>
              <span className="muted small solar-day">{weekday}</span>
              <span className="grow" />
              <button onClick={() => (setPlaying(false), goTo(nowJd()))}>{t('Şimdi')}</button>
              {chart && (
                <button onClick={() => (setPlaying(false), goTo(chart.jd))} title={chart.name}>
                  {chart.event ? t('Olay anı') : t('Doğum anı')}
                </button>
              )}
            </div>
            <p className="muted small solar-cap">
              {caption} {t('Ay, görülebilsin diye olduğundan uzağa çizilir.')}
            </p>
          </section>

          <aside className="solar-side">
            <section className="solar-card" style={{ borderColor: body.color }}>
              <h3>
                <span className="solar-dot" style={{ background: body.color }} aria-hidden /> {nameOf(selected)}
                {view && view.speed < 0 && <span className="solar-retro">{t('retro')}</span>}
              </h3>
              {selected !== 'earth' && m.planets[selected] && <p className="muted small">{m.planets[selected].keywords}</p>}
              <dl>
                {view && (
                  <>
                    <dt>{t('Dünya’dan bakınca')}</dt>
                    <dd>
                      <span className="glyph">{signGlyph(splitDeg(view.lon).sign)}</span> {signOf(view.lon).name} {signOf(view.lon).deg}°
                    </dd>
                    <dt>{t('Dünya’ya uzaklık')}</dt>
                    <dd>{distance(view.dist)}</dd>
                  </>
                )}
                {sunDist !== null && selected !== 'moon' && (
                  <>
                    <dt>{t('Güneş’e uzaklık')}</dt>
                    <dd>{distance(sunDist)}</dd>
                  </>
                )}
                {body.period > 0 && (
                  <>
                    <dt>{selected === 'moon' ? t('Dünya çevresinde bir tur') : t('Güneş çevresinde bir tur')}</dt>
                    <dd>{lap(body.period)}</dd>
                  </>
                )}
              </dl>
              {view && view.speed < 0 && (
                <p className="small">{t('Geri gidiş bir görüntüdür: Dünya ile gezegenin hızları farklı olduğu için oluşur, gezegen gerçekte yön değiştirmez.')}</p>
              )}
            </section>
            <ul className="solar-list" aria-label={t('Gezegenler')}>
              {SOLAR_BODIES.filter((b) => center === 'sun' || b.key !== 'earth').map((b) => {
                const v = b.swe !== null ? seen?.bodies[b.swe] : undefined
                return (
                  <li key={b.key}>
                    <button className={b.key === selected ? 'on' : ''} aria-pressed={b.key === selected} onClick={() => choose(b.key)} onMouseEnter={() => setHover(b.key)} onMouseLeave={() => setHover(null)}>
                      <span className="solar-dot" style={{ background: b.color }} aria-hidden />
                      <span className="glyph" aria-hidden>
                        {b.key === 'earth' ? '⊕' : glyph(b.key)}
                      </span>
                      <span className="solar-name">{nameOf(b.key)}</span>
                      {v && (
                        <span className="muted small">
                          {signOf(v.lon).name} {signOf(v.lon).deg}°{v.speed < 0 ? ' ℞' : ''}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
            <label className="inline small solar-scale">
              <input type="checkbox" checked={trueScale} onChange={(e) => changeScale(e.target.checked)} /> {t('Gerçek uzaklık oranları')}
            </label>
          </aside>
        </div>
      </div>
    </div>
  )
}
