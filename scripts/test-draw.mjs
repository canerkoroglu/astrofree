// Checks that charts are drawn where the sky says. The real components are rendered, positions are
// read back from the drawing, and compared with Swiss Ephemeris values taken directly:
// the chart wheel (signs, planets, degree labels, houses, angles, aspect lines), the
// astrocartography lines and the world map.
//   npm run test:draw
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { gunzipSync } from 'node:zlib'
import { build } from 'vite'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'src').replaceAll('\\', '/')
const entry = `${src}/renderer/src/__test-draw.ts` // never written: served by the plugin below
const code = `
export { default as ChartWheel } from './components/ChartWheel'
export { chartJd, computeCharts } from './lib/chart'
export { acgLines } from './lib/acg'
export { ASPECT, glyph, signGlyph } from './lib/astro'
export { WORLD_PATH } from './assets/world'
export { mergeSettings } from '@shared/defaults'
export { computeMany, getSwe } from '${src}/main/ephemeris'
export { findReturn } from '${src}/main/tools'
export { renderToString } from 'react-dom/server'
export { createElement } from 'react'`
const bundle = await build({
  root,
  configFile: false,
  logLevel: 'error',
  resolve: { alias: { '@shared': `${src}/shared` } },
  oxc: { jsx: { runtime: 'automatic' } },
  plugins: [{ name: 'entry', enforce: 'pre', resolveId: (id) => (id === entry ? id : undefined), load: (id) => (id === entry ? code : undefined) }],
  ssr: { noExternal: true, external: ['swisseph-wasm'] },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: { ssr: entry, write: false, minify: false }
})
const dir = mkdtempSync(join(tmpdir(), 'astrofree-draw-'))
writeFileSync(join(dir, 'app.mjs'), bundle.output[0].code.replace(/(["'])swisseph-wasm\1/g, JSON.stringify(import.meta.resolve('swisseph-wasm'))))
globalThis.document = { documentElement: {} }
const app = await import(pathToFileURL(join(dir, 'app.mjs')).href).finally(() => rmSync(dir, { recursive: true, force: true }))
const swe = await app.getSwe() // before `window` exists: the engine must see Node, not a browser
globalThis.window = { astro: { compute: app.computeMany, tools: { returnTime: app.findReturn } } }

let failed = 0
const check = (name, ok, got = '') => {
  if (!ok) failed++
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${ok ? '' : ` — ${JSON.stringify(got)?.slice(0, 400)}`}`)
}
const norm = (x) => ((x % 360) + 360) % 360
/** Signed distance a − b, −180…180. */
const diff = (a, b) => (norm(a - b) > 180 ? norm(a - b) - 360 : norm(a - b))
const nearest = (lons, want) => lons.map((l) => diff(l, want)).sort((a, b) => Math.abs(a) - Math.abs(b))[0] ?? NaN
const BODY = { sun: 0, moon: 1, mercury: 2, venus: 3, mars: 4, jupiter: 5, saturn: 6, uranus: 7, neptune: 8, pluto: 9, chiron: 15 }
const SIDEREAL = 65536
const EQUATORIAL = 2048

// Local birth time, its zone, and the same moment in UT worked out by hand.
const PLACES = [
  ['İstanbul', '1985-05-12 14:20', { kind: 'zone', zone: 'Europe/Istanbul' }, '1985-05-12T11:20Z', 41.01, 28.97],
  ['Sydney', '1990-01-03 06:05', { kind: 'zone', zone: 'Australia/Sydney' }, '1990-01-02T19:05Z', -33.87, 151.21],
  ['Louisville', '1942-01-17 18:35', { kind: 'offset', minutes: -360 }, '1942-01-18T00:35Z', 38.25, -85.7667],
  ['Quito', '2001-09-23 00:00', { kind: 'zone', zone: 'America/Guayaquil' }, '2001-09-23T05:00Z', -0.18, -78.47],
  ['Reykjavik', '1975-06-21 12:00', { kind: 'zone', zone: 'Atlantic/Reykjavik' }, '1975-06-21T12:00Z', 64.15, -21.94]
].map(([name, local, tz, ut, lat, lon]) => {
  const [y, m, d, h, mi] = local.split(/\D/).map(Number)
  const place = { name, lat, lon, zone: tz.zone ?? null }
  return { rec: { id: name, name, local: { y, m, d, h, mi, s: 0 }, tz, place, createdAt: 1, updatedAt: 1 }, jd: Date.parse(ut) / 86400000 + 2440587.5, lat, lon }
})
const TRANSIT = 2461397.2 // 22 December 2026
const charts = (p, settings, outers = []) =>
  app.computeCharts({ natal: p.rec, eventJd: TRANSIT, eventPlace: p.rec.place, eventTz: p.rec.tz, outers, partner: null, settings })

check('Doğum saati UT’ye doğru çevriliyor', PLACES.every((p) => Math.abs(app.chartJd(p.rec) - p.jd) * 86400 < 1), PLACES.map((p) => (app.chartJd(p.rec) - p.jd) * 24))

// ---- chart wheel ---------------------------------------------------------------------------
const LIMIT = 0.02 // degrees
const seen = { burç: [], gezegen: [], yazı: [], ev: [], açı: [] }
const missing = []
const attr = (tag, name) => Number(new RegExp(`\\s${name}="([-\\d.]+)"`).exec(tag)[1])
const lineTags = (html, cls) => html.match(new RegExp(`<line [^>]*class="${cls}[^>]*>`, 'g')) ?? []
let wheels = 0
for (const p of PLACES)
  for (const houseSystem of ['P', 'W', 'K'])
    for (const orientation of ['asc', 'aries'])
      for (const sid of [null, 1])
        for (const outers of [[], ['transit']]) {
          wheels++
          const settings = { ...app.mergeSettings(null), houseSystem, orientation, zodiac: sid === null ? 'tropical' : 'sidereal', sidMode: sid ?? 1 }
          const c = await charts(p, settings, outers)
          const html = app.renderToString(app.createElement(app.ChartWheel, { natal: c.natal, outers: c.outers, settings, aspectLayer: outers.length ? 0 : -1 }))
          if (sid !== null) swe.set_sid_mode(sid, 0, 0)
          const flag = sid === null ? 0 : SIDEREAL
          const houses = swe.houses_ex(p.jd, flag, p.lat, p.lon, houseSystem)
          const [asc, mc] = houses.ascmc
          // By the convention alone: the Ascendant (or 0° Aries) on the left, the zodiac counter-clockwise.
          const lonOf = (x, y) => norm((Math.atan2(500 - y, x - 500) * 180) / Math.PI - 180 + (orientation === 'asc' ? asc : 0))
          const outerEnd = (tag) => lonOf(attr(tag, 'x1'), attr(tag, 'y1'))
          const note = (kind, error, what) => seen[kind].push({ error: Math.abs(error), what: `${p.rec.name} ${houseSystem} ${orientation} ${sid ?? ''} ${what}` })

          html.split('<g class="w-sign">').slice(1).forEach((g, i) => {
            const [, x, y] = /d="M([-\d.]+),([-\d.]+)/.exec(g)
            note('burç', diff(lonOf(Number(x), Number(y)), i * 30), i)
          })

          // Rings from the outside in: the transit, then the birth chart (whose ASC and MC are lines).
          const drawn = html.split('<g class="w-planet">').slice(1)
          for (const [layer, jd] of [...c.outers.map((o) => [o, TRANSIT]), [c.natal, p.jd]]) {
            const points = layer.points.filter((x) => layer !== c.natal || (x.key !== 'asc' && x.key !== 'mc'))
            const ring = drawn.splice(0, points.length)
            for (const [key, id] of Object.entries(BODY)) {
              const g = ring.find((x) => x.includes(`>${app.glyph(key)}<`))
              if (!g) {
                missing.push(`${p.rec.name} ${layer.kind} ${key}`)
                continue
              }
              const want = swe.calc_ut(jd, id, 2 | flag)[0]
              note('gezegen', diff(outerEnd(/<line [^>]*>/.exec(g)[0]), want), key)
              const deg = Number(/class="w-deg"[^>]*>(\d+)/.exec(g)[1])
              const min = Number(/class="w-min"[^>]*>(\d+)/.exec(g)[1])
              const symbol = [...g.matchAll(/class="w-glyph"[^>]*>([^<]+)</g)].pop()[1]
              const sign = Array.from({ length: 12 }, (_, i) => app.signGlyph(i)).indexOf(symbol)
              note('yazı', diff(sign * 30 + deg + (min + 0.5) / 60, want), `${key} ${deg}°${min}'`)
            }
          }
          if (drawn.length) missing.push(`${p.rec.name}: ${drawn.length} fazla gezegen`)

          const cusps = lineTags(html, 'w-cusp').map(outerEnd)
          for (const cusp of [...houses.cusps].slice(-12)) note('ev', nearest(cusps, cusp), `ev ${cusp.toFixed(1)}`)
          const angles = lineTags(html, 'w-cusp w-angle').map(outerEnd)
          for (const angle of [asc, asc + 180, mc, mc + 180]) note('ev', nearest(angles, angle), `köşe ${norm(angle).toFixed(1)}`)

          // The two ends of an aspect line are as far apart as its name and orb say.
          for (const g of html.split('<g class="w-asp">').slice(1)) {
            const line = /<line [^>]*>/.exec(g)[0]
            const title = /<title>([^<]*)/.exec(g)[1]
            const [, od, om] = /orb (\d+)°(\d+)/.exec(title)
            const apart = Math.abs(diff(outerEnd(line), lonOf(attr(line, 'x2'), attr(line, 'y2'))))
            const angle = Object.values(app.ASPECT).find((a) => title.includes(` ${a.name} `)).angle
            note('açı', Math.max(0, Math.abs(Math.abs(apart - angle) - (Number(od) + Number(om) / 60)) - 1 / 60), title)
          }
        }
const NAMES = { burç: 'burç sınırları', gezegen: 'gezegenler', yazı: 'derece yazıları', ev: 'ev ve köşe çizgileri', açı: 'açı çizgileri' }
for (const [kind, list] of Object.entries(seen)) {
  const bad = list.filter((x) => !(x.error <= LIMIT))
  check(`Çark: ${NAMES[kind]} yerinde (${wheels} çark, ${list.length} öğe)`, list.length >= wheels && !bad.length, bad.slice(0, 3))
}
check('Çark: hiçbir gezegen eksik ya da fazla değil', !missing.length, missing.slice(0, 5))

// ---- astrocartography ------------------------------------------------------------------------
// On a planet's MC/IC line it crosses the meridian; on its ASC/DSC line it is on the horizon, rising or setting.
{
  const bad = []
  let points = 0
  const R = Math.PI / 180
  for (const p of PLACES) {
    const c = await charts(p, app.mergeSettings(null))
    const sidereal = swe.sidtime(p.jd) * 15
    const lines = app.acgLines(c.natal, p.lon)
    for (const [key, id] of Object.entries(BODY)) {
      const own = lines.filter((l) => l.key === key)
      if (own.length !== 4) bad.push(`${p.rec.name} ${key}: ${own.length} çizgi`)
      const [ra, dec] = swe.calc_ut(p.jd, id, 2 | EQUATORIAL)
      for (const l of own)
        for (const [, x, y] of l.d.matchAll(/[ML]([-\d.]+) ([-\d.]+)/g)) {
          points++
          const lat = 90 - Number(y)
          const hour = diff(sidereal + Number(x) - 180, ra) // hour angle: negative before the meridian
          const height = Math.asin(Math.sin(lat * R) * Math.sin(dec * R) + Math.cos(lat * R) * Math.cos(dec * R) * Math.cos(hour * R)) / R
          const error = l.angle === 'MC' ? hour : l.angle === 'IC' ? diff(hour, 180) : height
          const wrongSide = (l.angle === 'ASC' && hour > 0.1 && hour < 179.9) || (l.angle === 'DSC' && hour < -0.1 && hour > -179.9)
          if (!(Math.abs(error) <= LIMIT) || wrongSide) bad.push(`${p.rec.name} ${key} ${l.angle} ${x},${y}: ${error.toFixed(3)}`)
        }
    }
  }
  check(`Astrokartografi: çizgiler ufukta ve meridyende (${points} nokta)`, points > 10000 && !bad.length, bad.slice(0, 3))
}

// ---- world map ---------------------------------------------------------------------------------
{
  const shapes = app.WORLD_PATH.split('M').slice(1).map((d) => {
    const n = d.match(/-?\d*\.?\d+/g).map(Number)
    const pts = Array.from({ length: n.length / 2 }, (_, i) => [n[2 * i], n[2 * i + 1]])
    const xs = pts.map((q) => q[0])
    const ys = pts.map((q) => q[1])
    const span = (v) => v.reduce(([a, b], x) => [Math.min(a, x), Math.max(b, x)], [Infinity, -Infinity])
    return { pts, x: span(xs), y: span(ys) }
  })
  const land = (x, y) => {
    let inside = false
    for (const s of shapes) {
      if (x < s.x[0] || x > s.x[1] || y < s.y[0] || y > s.y[1]) continue
      for (let i = 0, j = s.pts.length - 1; i < s.pts.length; j = i++) {
        const [ax, ay] = s.pts[i]
        const [bx, by] = s.pts[j]
        if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside
      }
    }
    return inside
  }
  // Coastal cities may fall just off a simplified coast: allow about 10 km.
  const onLand = (x, y) => [[0, 0], [0.1, 0], [-0.1, 0], [0, 0.1], [0, -0.1]].some(([a, b]) => land(x + a, y + b))
  const cities = JSON.parse(gunzipSync(readFileSync(join(root, 'resources/cities.json.gz'))))
  const rows = (cities.rows ?? cities.cities ?? cities).slice(0, 3000) // latitude in column 5, longitude in 6; largest first
  const share = (shift) => rows.filter((r) => onLand(r[6] + 180 + shift, 90 - r[5])).length / rows.length
  const right = share(0)
  check(`Dünya haritası: en büyük ${rows.length} şehir karada (%${(right * 100).toFixed(1)})`, rows.length === 3000 && right > 0.99, right)
  check('Dünya haritası: 2° kaysa fark edilirdi', share(2) < 0.9, share(2))
}

console.log(failed ? `\n${failed} test başarısız` : '\nTüm çizim testleri geçti')
process.exit(failed ? 1 : 0)
