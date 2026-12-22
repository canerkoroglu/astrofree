// Everything the calculation threads can run (see engine.ts). Nothing here may import Electron.
import { cityForZone, nearestCity, searchCities } from './cities'
import { computeMany, withSwe } from './ephemeris'
import { skyReport } from './events'
import { electionalSearch, ephemSeries, findReturn, fixedStars, lunarPhases, moonStays, nightSky, planetaryHours, rectify, solarStates, timingFacts, transitSearch } from './tools'

const api = {
  computeMany,
  skyReport,
  electionalSearch,
  ephemSeries,
  findReturn,
  fixedStars,
  lunarPhases,
  moonStays,
  nightSky,
  planetaryHours,
  rectify,
  solarStates,
  timingFacts,
  transitSearch,
  searchCities,
  nearestCity,
  cityForZone
}
export type EngineApi = typeof api
export type EngineFn = keyof EngineApi

export const runEngine = (fn: EngineFn, args: unknown[]): Promise<unknown> =>
  withSwe(() => (api[fn] as (...a: unknown[]) => unknown)(...args))
