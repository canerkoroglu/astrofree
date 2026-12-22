// Checks the newer sky calculations against known values, without Electron:
// exact Moon phases (Ay Takvimi), tonight's sky (Bu gece) and birth-time rectification
// (a chart whose time is known must come out first from events made from that time), and the
// void-of-course Moon.
//   npm run test:tools
import { registerHooks } from 'node:module'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const src = join(dirname(fileURLToPath(import.meta.url)), '..', 'src')
registerHooks({
  resolve(spec, ctx, next) {
    let base = null
    if (spec.startsWith('@shared/')) base = join(src, 'shared', spec.slice(8))
    else if (spec.startsWith('.') && ctx.parentURL?.startsWith(pathToFileURL(src).href)) base = join(dirname(fileURLToPath(ctx.parentURL)), spec)
    if (base) for (const ext of ['.ts', '.tsx', '/index.ts', '']) if (existsSync(base + ext) && (ext || /\.\w+$/.test(base))) return next(pathToFileURL(base + ext).href, ctx)
    return next(spec, ctx)
  }
})
const { lunarPhases, nightSky, rectify } = await import(pathToFileURL(join(src, 'main/tools.ts')).href)
const { voidOfCourse } = await import(pathToFileURL(join(src, 'main/events.ts')).href)
const { getSwe } = await import(pathToFileURL(join(src, 'main/ephemeris.ts')).href)
const swe = await getSwe()

let failed = 0
const check = (name, ok, got) => {
  if (!ok) failed++
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${ok ? '' : ` — ${JSON.stringify(got)}`}`)
}
const jdOf = (iso) => Date.parse(iso) / 86400000 + 2440587.5
const near = (a, b, min) => Math.abs(a - b) * 1440 <= min

// Moon phases, November–December 2026 (published UT times).
const ph = await lunarPhases(jdOf('2026-11-19T00:00Z'), 40)
const full = ph.find((p) => p.phase === 2)
const nm = ph.find((p) => p.phase === 0)
check('Dolunay 24 Kasım 2026 14:53 UT', full && near(full.jd, jdOf('2026-11-24T14:53Z'), 3), full)
check('Yeni Ay 9 Aralık 2026 00:51 UT', nm && near(nm.jd, jdOf('2026-12-09T00:51Z'), 3), nm)
check('Evreler sırayla', ph.every((p, i) => i === 0 || p.phase === (ph[i - 1].phase + 1) % 4), ph.map((p) => p.phase))

// Tonight from Istanbul, 19 November 2026.
const n = await nightSky(jdOf('2026-11-19T12:00Z'), 41.01, 28.97, null)
const venus = n.bodies.find((b) => b.body === 3)
check('İstanbul gün batımı 14:42 UT (17:42 TRT)', n.sunset && near(n.sunset, jdOf('2026-11-19T14:42Z'), 5), n.sunset)
check('Venüs sabah gökyüzünde, çok parlak', venus && venus.from && venus.from > n.sunset + 0.4 && venus.magnitude < -4, venus)
check('Ay büyüyor, yarıdan fazlası aydınlık', n.moonWaxing && n.moonLit > 0.5 && n.moonLit < 0.9, n.moonLit)
check('2 Ağustos 2027 Güneş tutulması İstanbul’dan görünür', n.eclipses.some((e) => e.solar && near(e.jd, jdOf('2027-08-02T09:40Z'), 30)), n.eclipses)

// Rectification: a known time (15 June 1980, 10:20 local UTC+3, Istanbul) and events on
// the dates slow planets crossed that chart's angles.
const lat = 41.01
const lon = 28.97
const dayStart = 2444405.5 - 3 / 24
const trueJd = dayStart + (10 * 60 + 20) / 1440
const h = swe.houses_ex(trueJd, 0, lat, lon, 'W')
const norm = (x) => ((x % 360) + 360) % 360
const d180 = (x) => (norm(x) > 180 ? norm(x) - 360 : norm(x))
const events = []
for (const b of [6, 7, 9, 5])
  for (const [target, axis] of [[h.ascmc[0], 'asc'], [h.ascmc[1], 'mc'], [h.ascmc[0] + 180, 'asc'], [h.ascmc[1] + 180, 'mc']]) {
    let prev = null
    for (let t = trueJd + 365 * 5; t < trueJd + 365 * 44; t += 2) {
      const d = d180(swe.calc_ut(t, b, 2)[0] - target)
      if (prev !== null && Math.sign(d) !== Math.sign(prev) && Math.abs(d) < 5) {
        events.push({ id: `${b}${axis}${events.length}`, jd: Math.round(t), category: axis === 'mc' ? 'career' : 'relationship' })
        break
      }
      prev = d
    }
  }
const cands = []
for (let m = 0; m < 1440; m += 4) cands.push(dayStart + m / 1440)
const r = await rectify({ candidates: cands, lat, lon, events: events.slice(0, 7) })
const bestMin = r.best[0] ? Math.round((cands[r.best[0].index] - dayStart) * 1440) : null
check('Saat düzeltme: bilinen saat (10:20) ±8 dk içinde birinci', bestMin !== null && Math.abs(bestMin - 620) <= 8, r.best.map((b) => Math.round((cands[b.index] - dayStart) * 1440)))
check('Saat düzeltme: adaylar en az 20 dk arayla', r.best.every((b, i) => r.best.every((c, j) => i === j || Math.abs(b.index - c.index) * 4 >= 20)))

// Void-of-course Moon. Reference spans (2000: the last aspect falls two hours before the ingress,
// which an earlier version missed):
// date, sidereal mode, start, end, last body, last aspect.
const VOC = [
  ['1942-01-18T00:35Z', null, '1942-01-19T00:32:45Z', '1942-01-19T06:43:09Z', 7, 90],
  ['1985-05-12T11:20Z', null, '1985-05-14T12:11:45Z', '1985-05-14T22:25:09Z', 6, 120],
  ['2000-01-01T12:00Z', null, '2000-01-02T19:28:19Z', '2000-01-02T21:31:46Z', 4, 90],
  ['2026-12-22T00:00Z', null, '2026-12-23T17:00:56Z', '2026-12-23T21:58:13Z', 5, 60],
  ['2026-12-22T00:00Z', 1, '2026-12-22T11:46:30Z', '2026-12-23T12:55:58Z', 4, 90],
  ['2050-07-04T06:00Z', null, '2050-07-05T18:42:11Z', '2050-07-05T22:43:13Z', 8, 120],
]
const moonLon = (sid) => {
  if (sid !== null) swe.set_sid_mode(sid, 0, 0)
  return (t, b) => swe.calc_ut(t, b, sid === null ? 2 : 2 | 65536)[0]
}
for (const [at, sid, start, end, body, aspect] of VOC) {
  const v = voidOfCourse(jdOf(at), moonLon(sid))
  check(`Ay boşluğu ${at.slice(0, 10)}${sid === null ? '' : ' (sidereal)'}`, v && near(v.start, jdOf(start), 0.1) && near(v.end, jdOf(end), 0.1) && v.lastBody === body && v.lastAspect === aspect, v)
}
// And by definition, over a year: the Moon makes an exact aspect at the start, changes sign at
// the end, and makes no other aspect in between.
{
  const lonAt = moonLon(null)
  const gaps = (t) =>
    [0, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((b) => [0, 60, -60, 90, -90, 120, -120, 180].map((a) => d180(lonAt(t, 1) - lonAt(t, b) - a)))
  const bad = []
  let n = 0
  for (let t = jdOf('2026-01-01T00:00Z'); t < jdOf('2027-01-01T00:00Z'); n++) {
    const v = voidOfCourse(t, lonAt)
    const min = 1 / 1440
    const d = d180(lonAt(v.start, 1) - lonAt(v.start, v.lastBody))
    if (Math.abs(Math.abs(d) - v.lastAspect) > 0.02) bad.push(['açı tam değil', v])
    if (Math.floor(lonAt(v.end - 2 * min, 1) / 30) === Math.floor(lonAt(v.end + 2 * min, 1) / 30)) bad.push(['burç değişmiyor', v])
    let prev = gaps(v.start + 3 * min)
    for (let x = v.start + 3 * min; x < v.end - 3 * min; ) {
      x = Math.min(x + 0.05, v.end - 3 * min)
      const cur = gaps(x)
      if (cur.some((g, i) => Math.sign(g) !== Math.sign(prev[i]) && Math.abs(g) < 20 && Math.abs(prev[i]) < 20)) bad.push(['arada açı var', v])
      prev = cur
    }
    t = v.end + 0.05
  }
  check(`Ay boşluğu 2026: ${n} dönem tanıma uyuyor`, n > 150 && !bad.length, bad.slice(0, 3))
}

console.log(failed ? `\n${failed} test başarısız` : '\nTüm gökyüzü araçları testleri geçti')
process.exit(failed ? 1 : 0)
