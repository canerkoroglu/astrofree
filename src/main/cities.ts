// The offline GeoNames city list. No Electron here: it runs in a calculation thread, and in the
// main process for CSV imports without coordinates.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { gunzipSync } from 'node:zlib'
import type { GeoResult } from '@shared/types'

// [name, ascii, alt names "|"-joined, country code, admin1, lat, lon, tz index, population]
type Row = [string, string, string, string, string, number, number, number, number]

interface CityDb {
  tz: string[]
  rows: Row[]
  keys: string[] // normalized search keys per row, "|"-joined
}

let db: CityDb | null = null

const fold = (s: string) =>
  s
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[’']/g, '')
    .trim()

function loadDb(dir: string): CityDb {
  if (db) return db
  const raw = JSON.parse(gunzipSync(readFileSync(join(dir, 'cities.json.gz'))).toString('utf8'))
  const rows = raw.rows as Row[]
  db = {
    tz: raw.tz,
    rows,
    keys: rows.map((r) => [r[0], r[1], ...(r[2] ? r[2].split('|') : [])].filter(Boolean).map(fold).join('|'))
  }
  return db
}

const countryNamesCache = new Map<string, Intl.DisplayNames>()
function countryName(cc: string, loc: string): string {
  try {
    let names = countryNamesCache.get(loc)
    if (!names) countryNamesCache.set(loc, (names = new Intl.DisplayNames([loc], { type: 'region' })))
    return names.of(cc) ?? cc
  } catch {
    return cc
  }
}

/** Cities whose name starts with the query, best match first. `dir`: resources folder; `loc`: language of country names. */
export function searchCities(dir: string, loc: string, query: string, limit = 15): GeoResult[] {
  const [placePart, ...rest] = query.split(',')
  const q = fold(placePart)
  if (q.length < 2) return []
  const qualifier = fold(rest.join(' '))
  const d = loadDb(dir)
  const scored: { i: number; score: number }[] = []
  for (let i = 0; i < d.rows.length; i++) {
    const keys = d.keys[i]
    const at = keys.indexOf(q)
    if (at < 0) continue
    // Match must start a name (start of string or after a "|"/space).
    const before = at === 0 ? '|' : keys[at - 1]
    if (before !== '|' && before !== ' ' && before !== '-') continue
    const after = keys[at + q.length]
    const exact = (after === undefined || after === '|') && (before === '|' || at === 0)
    const r = d.rows[i]
    if (qualifier) {
      const hay = fold(`${r[4]} ${countryName(r[3], loc)} ${r[3]}`)
      if (!qualifier.split(/\s+/).every((t) => hay.includes(t))) continue
    }
    // Rows are sorted by population, so index order breaks ties.
    scored.push({ i, score: (exact ? 0 : 1) * 1e7 + i })
  }
  scored.sort((a, b) => a.score - b.score)
  return scored.slice(0, limit).map(({ i }) => {
    const r = d.rows[i]
    const country = countryName(r[3], loc)
    return {
      name: [r[0], r[4] && r[4] !== r[0] ? r[4] : undefined, country].filter(Boolean).join(', '),
      lat: r[5],
      lon: r[6],
      country,
      cc: r[3],
      admin: r[4] || undefined,
      zone: d.tz[r[7]],
      population: r[8]
    }
  })
}

/** Closest bundled city to a coordinate, if one lies within maxKm. */
export function nearestCity(dir: string, loc: string, lat: number, lon: number, maxKm = 75): (GeoResult & { km: number }) | null {
  const d = loadDb(dir)
  const r = Math.PI / 180
  let best = -1
  let bestKm = Infinity
  const cosLat = Math.cos(lat * r)
  for (let i = 0; i < d.rows.length; i++) {
    const row = d.rows[i]
    const dLat = row[5] - lat
    if (Math.abs(dLat) > 2) continue
    let dLon = row[6] - lon
    if (dLon > 180) dLon -= 360
    if (dLon < -180) dLon += 360
    const km = 111.2 * Math.sqrt(dLat * dLat + (dLon * cosLat) ** 2)
    if (km < bestKm) {
      bestKm = km
      best = i
    }
  }
  if (best < 0 || bestKm > maxKm) return null
  const row = d.rows[best]
  const country = countryName(row[3], loc)
  return {
    name: [row[0], row[4] && row[4] !== row[0] ? row[4] : undefined, country].filter(Boolean).join(', '),
    lat: row[5],
    lon: row[6],
    country,
    cc: row[3],
    admin: row[4] || undefined,
    zone: d.tz[row[7]],
    km: bestKm
  }
}

/** The most populous bundled city in an IANA zone (rows are sorted by population). */
export function cityForZone(dir: string, loc: string, zone: string): GeoResult | null {
  const d = loadDb(dir)
  const idx = d.tz.indexOf(zone)
  if (idx < 0) return null
  const row = d.rows.find((r) => r[7] === idx)
  if (!row) return null
  const country = countryName(row[3], loc)
  return {
    name: [row[0], country].filter(Boolean).join(', '),
    lat: row[5],
    lon: row[6],
    country,
    cc: row[3],
    admin: row[4] || undefined,
    zone,
    population: row[8]
  }
}
