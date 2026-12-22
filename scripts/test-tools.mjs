// Checks the newer sky calculations against known values, without Electron:
// exact Moon phases (Ay Takvimi), tonight's sky (Bu gece) and birth-time rectification
// (a chart whose time is known must come out first from events made from that time), and the
// void-of-course Moon; then future positions, sign changes and calendar-day borders.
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
const { lunarPhases, moonStays, nightSky, rectify, solarStates, timingFacts } = await import(pathToFileURL(join(src, 'main/tools.ts')).href)
const { skyReport, voidOfCourse } = await import(pathToFileURL(join(src, 'main/events.ts')).href)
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

// Future dates against NASA JPL Horizons (apparent ecliptic longitude, Sun … Pluto). The Moon's
// margin is wider: how far the Earth's rotation will have slowed by then is an estimate.
{
  const dates = ['2030-01-01', '2045-07-01', '2060-03-21', '2080-10-15', '2100-12-31'].map((d) => jdOf(`${d}T00:00Z`))
  const jpl = [
    [280.6023, 99.5931, 1.132, 202.5571, 279.3443],
    [238.4216, 298.381, 222.7817, 226.5227, 279.3576],
    [279.4569, 125.0806, 334.4545, 197.6262, 296.8757],
    [289.5471, 126.5342, 47.0849, 240.5515, 264.5612],
    [314.7013, 84.7002, 4.6605, 293.6616, 253.2957],
    [230.5745, 342.3057, 57.3492, 312.1058, 226.8373],
    [48.3978, 246.2846, 59.0092, 309.0005, 216.88],
    [75.5576, 144.3679, 217.6161, 301.8121, 21.7312],
    [8.3781, 46.4533, 75.9566, 125.3088, 169.5085],
    [309.1648, 333.9265, 351.6129, 14.0633, 33.3847]
  ]
  const bad = []
  jpl.forEach((row, b) => row.forEach((l, i) => Math.abs(d180(swe.calc_ut(dates[i], b, 2)[0] - l)) > (b === 1 ? 0.006 : 0.001) && bad.push([b, i])))
  check('Gezegen konumları 2030–2100 NASA JPL ile aynı', !bad.length, bad)
}

// Sign changes at the times JPL longitudes give (UT, to the minute).
{
  const moon = ['2026-12-02T20:04', '2026-12-05T04:35', '2026-12-07T15:07', '2026-12-10T03:09', '2026-12-12T16:06', '2026-12-15T04:36', '2026-12-17T14:34', '2026-12-19T20:30', '2026-12-21T22:27', '2026-12-23T21:58', '2026-12-25T21:12', '2026-12-27T22:13', '2026-12-30T02:27', '2027-01-01T10:16']
  const sun = ['2027-01-20T07:30', '2027-02-18T21:33', '2027-03-20T20:25', '2027-04-20T07:18', '2027-05-21T06:18', '2027-06-21T14:11', '2027-07-23T01:05', '2027-08-23T08:14', '2027-09-23T06:02', '2027-10-23T15:33', '2027-11-22T13:16', '2027-12-22T02:42']
  const stays = await moonStays(jdOf('2026-12-01T00:00Z'), 31, null)
  check('Ay burç geçişleri Aralık 2026 (NASA JPL)', stays.length === moon.length && stays.every((s, i) => near(s.end, jdOf(`${moon[i]}Z`), 1.5)), stays.map((s) => s.end))
  const sky = await skyReport(jdOf('2027-01-01T00:00Z'), 364, null)
  const got = sky.events.filter((e) => e.kind === 'ingress' && e.body === 0)
  check('Güneş burç geçişleri 2027 (NASA JPL)', got.length === 12 && got.every((e, i) => near(e.jd, jdOf(`${sun[i]}Z`), 2.5) && Math.floor(e.lon / 30) === (10 + i) % 12), got)
}

// Calendar days keep their borders when the clocks change, and the hours named are local hours.
{
  const { jdToLocal, localNoons, localToJd, sameLocalDay } = await import(pathToFileURL(join(src, 'renderer/src/lib/time.ts')).href)
  for (const zone of ['Europe/Istanbul', 'Europe/Berlin', 'America/New_York', 'Australia/Sydney', 'Africa/Cairo']) {
    const tz = { kind: 'zone', zone }
    const start = localToJd({ y: 2027, m: 1, d: 1, h: 0, mi: 0, s: 0 }, tz, 0)
    const noons = localNoons(start, 365, tz, 0)
    const wrong = noons.filter((jd, i) => {
      const l = jdToLocal(jd, tz, 0)
      const want = new Date(Date.UTC(2027, 0, 1 + i))
      return l.h !== 12 || l.mi !== 0 || l.m !== want.getUTCMonth() + 1 || l.d !== want.getUTCDate()
    })
    check(`Gün sınırları 2027 ${zone}`, noons.length === 365 && !wrong.length && !sameLocalDay(noons[200], noons[201], tz, 0), wrong.slice(0, 3))

    const lonAt = moonLon(null)
    const { days } = await timingFacts(noons, null)
    const off = days.filter((d) => {
      const l = jdToLocal(d.jd, tz, 0)
      const free = []
      let edge = false // a void period that begins or ends on the hour, within the search's tolerance
      for (let h = 8; h <= 21; h++) {
        const t = localToJd({ ...l, h, mi: 0, s: 0 }, tz, 0)
        const v = voidOfCourse(t, lonAt)
        if (near(t, v.start, 1) || near(t, v.end, 1)) edge = true
        if (!(t >= v.start && t < v.end)) free.push(h)
      }
      if (edge) return false
      return free.length !== d.freeHours || (free[0] ?? null) !== d.freeFrom
    })
    check(`Ay boşluğunun yerel saatleri 2027 ${zone}`, !off.length, off.slice(0, 3))
  }
}

// The Solar System view: planets around the Sun against NASA JPL Horizons vectors (1990, 2026, 2077),
// read between stored moments, and directions from the Earth against the chart's own longitudes.
{
  const { eclLon, len, orbitOf, SOLAR_BODIES, SolarTrack, squeeze, sub } = await import(pathToFileURL(join(src, 'renderer/src/lib/solar.ts')).href)
  const when = [2448014.5, 2461396.5, 2480000.5]
  const jpl = {
    mercury: [[-0.337517, -0.287608, 0.007497], [-0.152322, -0.439786, -0.021971], [0.186476, 0.250336, 0.003397]],
    venus: [[0.199861, -0.699444, -0.021077], [-0.414058, 0.586311, 0.031949], [0.457652, 0.558805, -0.018631]],
    earth: [[-0.743791, -0.680317, -1.6e-05], [0.004127, 0.983714, -6.4e-05], [0.412232, 0.896447, -0.000164]],
    mars: [[0.687072, -1.224882, -0.042554], [-0.916837, 1.359032, 0.050961], [-1.42052, 0.865965, 0.052841]],
    jupiter: [[-1.480858, 4.979465, 0.012558], [-3.939967, 3.592985, 0.073226], [-3.097439, -4.41035, 0.087703]],
    saturn: [[3.417061, -9.416375, 0.028334], [9.137098, 2.212599, -0.402246], [1.994093, -9.861, 0.090835]],
    uranus: [[2.386763, -19.254198, -0.102397], [8.640212, 17.399094, -0.04741], [7.296054, -18.22107, -0.161847]],
    neptune: [[6.763472, -29.437279, 0.450342], [29.82243, 1.638525, -0.720997], [-13.153368, 26.942813, -0.251806]],
    pluto: [[-19.676889, -20.732925, 7.910201], [20.183559, -29.282466, -2.704235], [44.032203, 7.860594, -13.578971]]
  }
  const track = new SolarTrack(solarStates, () => {})
  for (const jd of when) track.want(jd - 10, jd + 10)
  await new Promise((r) => setTimeout(r, 300))
  const bad = []
  when.forEach((jd, i) => {
    for (const k of Object.keys(jpl)) {
      // Distances do not depend on the axes, so they compare whatever the reference frame.
      for (const from of [null, 'earth', 'jupiter']) {
        const want = from ? len(sub(jpl[k][i], jpl[from][i])) : len(jpl[k][i])
        const got = from ? len(sub(track.fromSun(k, jd), track.fromSun(from, jd))) : len(track.fromSun(k, jd))
        if (Math.abs(want - got) > 1e-4) bad.push([k, from, jd, want, got])
      }
    }
  })
  check('Güneş Sistemi: gezegenlerin yeri NASA JPL ile aynı (1990, 2026, 2077)', !bad.length, bad.slice(0, 4))
  const off = []
  for (const b of SOLAR_BODIES)
    for (const jd of when)
      for (const d of [0.3, 1.9, 3.7]) {
        if (b.swe === null) continue
        const seen = swe.calc_ut(jd + d, b.swe, 2)[0]
        const p = track.fromEarth(b.key, jd + d)
        if (Math.abs(d180(eclLon(p) - seen)) > 0.03 || Math.abs(d180(eclLon(squeeze(p, 0.45)) - eclLon(p))) > 1e-6) off.push([b.key, jd + d, seen, eclLon(p)])
      }
  check('Güneş Sistemi: Dünya’dan bakış haritadaki burç ve dereceyle aynı', !off.length, off.slice(0, 4))
  const loose = Object.keys(jpl).filter((k) => {
    const s = track.state(k, when[1])
    return Math.min(...orbitOf(s.r, s.v, 3600).map((p) => len(sub(p, s.r)))) > 0.003 * len(s.r)
  })
  check('Güneş Sistemi: her yörünge gezegeninden geçiyor', !loose.length, loose)
}

console.log(failed ? `\n${failed} test başarısız` : '\nTüm gökyüzü araçları testleri geçti')
process.exit(failed ? 1 : 0)
