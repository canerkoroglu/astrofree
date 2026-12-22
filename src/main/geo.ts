// Place search: an offline GeoNames city database bundled with the app, with
// Open-Meteo geocoding only as a fallback when nothing local matches.
import { app } from 'electron'
import { join } from 'node:path'
import tzlookup from 'tz-lookup'
import type { GeoResult } from '@shared/types'
import { searchCities } from './cities'
import { mainLocale, tm } from './i18n'

export function resourcesDir(): string {
  // Packaged: electron-builder extraResources. Dev: <project>/resources next to out/main.
  return app.isPackaged ? process.resourcesPath : join(__dirname, '../../resources')
}

/** Best offline matches, looked up right here (file imports; the place search uses the engine thread). */
export const searchOffline = (query: string, limit = 15): GeoResult[] => searchCities(resourcesDir(), mainLocale().intl, query, limit)

interface OpenMeteoPlace {
  name: string
  latitude: number
  longitude: number
  country?: string
  admin1?: string
  timezone?: string
  population?: number
}

async function searchOnline(q: string, lang: string): Promise<GeoResult[]> {
  const url =
    'https://geocoding-api.open-meteo.com/v1/search?count=12&format=json' +
    `&language=${encodeURIComponent(lang)}&name=${encodeURIComponent(q)}`
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) })
  if (!res.ok) throw new Error(tm('Konum servisi hatası ({code})', { code: res.status }))
  const data = (await res.json()) as { results?: OpenMeteoPlace[] }
  return (data.results ?? []).map((r) => ({
    name: [r.name, r.admin1 !== r.name ? r.admin1 : undefined, r.country].filter(Boolean).join(', '),
    lat: r.latitude,
    lon: r.longitude,
    country: r.country,
    admin: r.admin1,
    zone: r.timezone || zoneAt(r.latitude, r.longitude) || undefined,
    population: r.population,
    online: true
  }))
}

export async function searchPlaces(query: string, lang: string, offline: (q: string) => Promise<GeoResult[]>): Promise<GeoResult[]> {
  const q = query.trim()
  if (q.length < 2) return []
  const local = await offline(q)
  if (local.length) return local
  try {
    return await searchOnline(q.split(',')[0], lang)
  } catch {
    return [] // offline and nothing in the bundled list: coordinates can be typed in
  }
}

export function zoneAt(lat: number, lon: number): string | null {
  try {
    return tzlookup(lat, lon)
  } catch {
    return null
  }
}
