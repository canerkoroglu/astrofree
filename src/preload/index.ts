import { contextBridge, ipcRenderer } from 'electron'
import type {
  ImportResult,
  RectifyRequest,
  RectifyResult,
  AiChatRequest,
  AiEvent,
  AppSettings,
  ChartRecord,
  ElectionRequest,
  ElectionWindow,
  EphemRequest,
  EphemResult,
  GeoResult,
  ProviderId,
  FixedStarPos,
  Interpretation,
  LunarPhase,
  NightSky,
  MoonStay,
  TimingFacts,
  PlanetaryHours,
  ProviderStatus,
  SkyReport,
  TransitHit,
  TransitSearchRequest,
  ChartChats,
  ChatSession
} from '@shared/types'

const api = {
  compute: (reqs: EphemRequest[]): Promise<EphemResult[]> => ipcRenderer.invoke('ephem:compute', reqs),
  sky: (jd: number, days: number, sidMode: number | null): Promise<SkyReport> => ipcRenderer.invoke('ephem:sky', jd, days, sidMode),

  tools: {
    transits: (req: TransitSearchRequest): Promise<TransitHit[]> => ipcRenderer.invoke('tools:transits', req),
    returnTime: (body: number, lon: number, jd: number, sid: number | null): Promise<number | null> =>
      ipcRenderer.invoke('tools:return', body, lon, jd, sid),
    stars: (jd: number, sid: number | null): Promise<FixedStarPos[]> => ipcRenderer.invoke('tools:stars', jd, sid),
    series: (start: number, days: number, step: number, bodies: number[], sid: number | null): Promise<{ jd: number[]; lon: Record<number, number[]> }> =>
      ipcRenderer.invoke('tools:series', start, days, step, bodies, sid),
    election: (req: ElectionRequest): Promise<ElectionWindow[]> => ipcRenderer.invoke('tools:election', req),
    hours: (jd: number, lat: number, lon: number, tzOffset: number): Promise<PlanetaryHours | null> =>
      ipcRenderer.invoke('tools:hours', jd, lat, lon, tzOffset),
    moon: (jd: number, days: number, sid: number | null): Promise<MoonStay[]> => ipcRenderer.invoke('tools:moon', jd, days, sid),
    timing: (noons: number[], sid: number | null): Promise<TimingFacts> => ipcRenderer.invoke('tools:timing', noons, sid),
    phases: (jd: number, days: number): Promise<LunarPhase[]> => ipcRenderer.invoke('tools:phases', jd, days),
    night: (jd: number, lat: number, lon: number, sid: number | null): Promise<NightSky> => ipcRenderer.invoke('tools:night', jd, lat, lon, sid),
    solar: (start: number, step: number, count: number): Promise<number[]> => ipcRenderer.invoke('tools:solar', start, step, count),
    rectify: (req: RectifyRequest): Promise<RectifyResult> => ipcRenderer.invoke('tools:rectify', req)
  },

  interp: {
    list: (): Promise<Interpretation[]> => ipcRenderer.invoke('interp:list'),
    add: (it: Interpretation): Promise<Interpretation[]> => ipcRenderer.invoke('interp:add', it),
    update: (id: string, patch: Partial<Interpretation>): Promise<Interpretation[]> => ipcRenderer.invoke('interp:update', id, patch),
    remove: (id: string): Promise<Interpretation[]> => ipcRenderer.invoke('interp:remove', id)
  },

  kb: {
    list: (): Promise<{ name: string; text: string }[]> => ipcRenderer.invoke('kb:list'),
    save: (name: string, text: string): Promise<void> => ipcRenderer.invoke('kb:save', name, text),
    import: (): Promise<string[]> => ipcRenderer.invoke('kb:import'),
    openDir: (): Promise<string> => ipcRenderer.invoke('kb:openDir'),
    trash: (name: string): Promise<void> => ipcRenderer.invoke('kb:trash', name)
  },

  backup: {
    choose: (): Promise<string | null> => ipcRenderer.invoke('backup:choose'),
    run: (dir?: string): Promise<string | null> => ipcRenderer.invoke('backup:run', dir),
    reveal: (path: string): Promise<void> => ipcRenderer.invoke('app:reveal', path)
  },

  exporter: {
    png: (rect: { x: number; y: number; width: number; height: number }, name: string): Promise<boolean> =>
      ipcRenderer.invoke('export:png', rect, name),
    pngData: (dataUrl: string, name: string): Promise<boolean> => ipcRenderer.invoke('export:pngData', dataUrl, name),
    copyImage: (dataUrl: string): Promise<boolean> => ipcRenderer.invoke('export:copyImage', dataUrl),
    pdf: (name: string): Promise<boolean> => ipcRenderer.invoke('export:pdf', name),
    ics: (content: string, name: string): Promise<boolean> => ipcRenderer.invoke('export:ics', content, name)
  },

  charts: {
    list: (): Promise<ChartRecord[]> => ipcRenderer.invoke('charts:list'),
    save: (rec: ChartRecord): Promise<ChartRecord[]> => ipcRenderer.invoke('charts:save', rec),
    remove: (id: string): Promise<ChartRecord[]> => ipcRenderer.invoke('charts:remove', id),
    exportAll: (recs: ChartRecord[]): Promise<boolean> => ipcRenderer.invoke('charts:export', recs),
    importFile: (): Promise<ImportResult | null> => ipcRenderer.invoke('charts:import'),
    importText: (text: string): Promise<ImportResult> => ipcRenderer.invoke('charts:importText', text),
    addMany: (recs: ChartRecord[]): Promise<{ charts: ChartRecord[]; added: number; duplicates: number }> => ipcRenderer.invoke('charts:addMany', recs),
    saveMany: (recs: ChartRecord[]): Promise<ChartRecord[]> => ipcRenderer.invoke('charts:saveMany', recs),
    removeMany: (ids: string[]): Promise<ChartRecord[]> => ipcRenderer.invoke('charts:removeMany', ids),
    exportText: (text: string, format: 'aaf' | 'csv', name: string): Promise<boolean> => ipcRenderer.invoke('charts:exportText', text, format, name)
  },

  settings: {
    get: (): Promise<AppSettings> => ipcRenderer.invoke('settings:get'),
    set: (s: AppSettings): Promise<AppSettings> => ipcRenderer.invoke('settings:set', s)
  },

  secrets: {
    set: (p: ProviderId, key: string): Promise<void> => ipcRenderer.invoke('secrets:set', p, key),
    status: (): Promise<Record<string, boolean>> => ipcRenderer.invoke('secrets:status')
  },

  chats: {
    list: (key: string): Promise<ChartChats> => ipcRenderer.invoke('chats:list', key),
    save: (key: string, session: ChatSession): Promise<ChartChats> => ipcRenderer.invoke('chats:save', key, session),
    rename: (key: string, id: string, title: string): Promise<ChartChats> => ipcRenderer.invoke('chats:rename', key, id, title),
    remove: (key: string, id: string): Promise<ChartChats> => ipcRenderer.invoke('chats:remove', key, id),
    setActive: (key: string, id: string | null): Promise<void> => ipcRenderer.invoke('chats:active', key, id)
  },

  geo: {
    search: (q: string, lang: string): Promise<GeoResult[]> => ipcRenderer.invoke('geo:search', q, lang),
    zone: (lat: number, lon: number): Promise<string | null> => ipcRenderer.invoke('geo:zone', lat, lon),
    placeForZone: (zone: string): Promise<GeoResult | null> => ipcRenderer.invoke('geo:placeForZone', zone),
    nearest: (lat: number, lon: number): Promise<(GeoResult & { km: number }) | null> => ipcRenderer.invoke('geo:nearest', lat, lon)
  },

  ai: {
    detect: (): Promise<ProviderStatus[]> => ipcRenderer.invoke('ai:detect'),
    models: (baseUrl: string, key: string | null, headers?: string): Promise<{ models?: string[]; error?: string }> =>
      ipcRenderer.invoke('ai:models', baseUrl, key, headers),
    testKey: (provider: ProviderId, key: string | null, baseUrl?: string, headers?: string): Promise<{ models?: string[]; error?: string }> =>
      ipcRenderer.invoke('ai:testKey', provider, key, baseUrl, headers),
    start: (req: AiChatRequest): void => ipcRenderer.send('ai:start', req),
    cancel: (id: string): void => ipcRenderer.send('ai:cancel', id),
    onEvent: (fn: (e: AiEvent) => void): (() => void) => {
      const listener = (_: unknown, e: AiEvent) => fn(e)
      ipcRenderer.on('ai:event', listener)
      return () => ipcRenderer.removeListener('ai:event', listener)
    }
  },

  onOpenChart: (fn: (id: string) => void): (() => void) => {
    const listener = (_: unknown, id: string) => fn(id)
    ipcRenderer.on('open-chart', listener)
    return () => ipcRenderer.removeListener('open-chart', listener)
  },
  report: {
    info: (): Promise<{ system: string; errors: string }> => ipcRenderer.invoke('app:reportInfo'),
    log: (source: string, message: string): Promise<void> => ipcRenderer.invoke('app:logError', source, message),
    openIssue: (title: string, body: string): Promise<void> => ipcRenderer.invoke('app:openIssue', title, body)
  },
  onMenu: (fn: (cmd: string) => void): (() => void) => {
    const listener = (_: unknown, cmd: string) => fn(cmd)
    ipcRenderer.on('menu', listener)
    return () => ipcRenderer.removeListener('menu', listener)
  },

  onUpdateReady: (fn: (version: string) => void): (() => void) => {
    const listener = (_: unknown, v: string) => fn(v)
    ipcRenderer.on('update-ready', listener)
    return () => ipcRenderer.removeListener('update-ready', listener)
  },
  installUpdate: (): Promise<void> => ipcRenderer.invoke('app:installUpdate'),
  checkUpdate: (): Promise<{ version: string; url: string } | null> => ipcRenderer.invoke('app:checkUpdate'),
  info: (): Promise<{ version: string; platform: string; userData: string }> => ipcRenderer.invoke('app:info'),
  openDoc: (name: 'LICENSE' | 'NOTICE.md' | 'THIRD_PARTY_NOTICES.md' | 'THIRD_PARTY_LICENSES.txt'): Promise<string> => ipcRenderer.invoke('app:openDoc', name)
}

export type AstroApi = typeof api

contextBridge.exposeInMainWorld('astro', api)
