import { t } from '../lib/i18n'
import { M } from '../lib/meanings'
import type { AppSettings, ChartRecord, Interpretation } from '@shared/types'
import type { Pattern } from '../lib/patterns'
import type { Computed } from '../lib/chart'
import ChartWheel from './ChartWheel'
import { MarkdownBlock } from './Interpretations'
import NatalInfo, { type StarConj } from './NatalInfo'

/** Print-only layout used for the PDF report (hidden on screen). */
export default function PrintReport({
  computed,
  rec,
  settings,
  natalJd,
  eventJd,
  patterns,
  stars,
  interpretations
}: {
  computed: Computed
  rec: ChartRecord
  settings: AppSettings
  natalJd: number
  eventJd: number
  patterns: Pattern[]
  stars: StarConj[]
  interpretations: Interpretation[]
}) {
  return (
    <div className="print-root">
      <PractitionerLine settings={settings} />
      <div className="print-wheel">
        <ChartWheel natal={computed.natal} outers={computed.outers} settings={settings} aspectLayer={computed.outers.length ? 0 : -1} />
      </div>
      <NatalInfo natal={computed.natal} rec={rec} settings={settings} natalJd={natalJd} eventJd={eventJd} patterns={patterns} stars={stars} />
      {interpretations.length > 0 && (
        <section className="print-interp">
          <h2>{t('Yorumlar')}</h2>
          {[...interpretations]
            .sort((a, b) => a.createdAt - b.createdAt)
            .map((it) => (
              <article key={it.id}>
                <h3>{it.title}</h3>
                <MarkdownBlock text={it.content} />
              </article>
            ))}
        </section>
      )}
      <p className="print-foot">{M().disclaimer}</p>
      {interpretations.length > 0 && <p className="print-foot">{t('Yapay zekâ hata yapabilir. Yanıtlar eğlence amaçlıdır; kişisel kararlar almadan önce bir uzmana danışın.')}</p>}
      <p className="print-foot">AstroFree · Swiss Ephemeris</p>
    </div>
  )
}

/** "Hazırlayan: …" at the top of a report, when the astrologer filled it in (Settings). */
export function PractitionerLine({ settings }: { settings: AppSettings }) {
  const p = settings.practitioner
  if (!p?.name.trim() && !p?.contact.trim()) return null
  return (
    <p className="print-by">
      {p.name.trim() && (
        <>
          {t('Hazırlayan')}: <strong>{p.name.trim()}</strong>
        </>
      )}
      {p.name.trim() && p.contact.trim() ? ' · ' : ''}
      {p.contact.trim()}
    </p>
  )
}
