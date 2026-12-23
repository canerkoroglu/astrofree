// The warning shown every time the app is opened, until "Don't show again for this version" is ticked
// (a new version asks again): the texts and AI answers may not be true, are for entertainment and are
// no advice, and the user answers for their own decisions.
// The app itself is not started before it is accepted, so no shortcut or menu can go around it.
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { LOCALES } from '@shared/i18n'
import type { AppSettings } from '@shared/types'
import App from '../App'
import { markLangPicked, withSystemLanguage } from '../lib/firstRun'
import { setLang, t } from '../lib/i18n'
import Select from './Select'

// Kept for this window only: a reload (after an error) does not ask again, the next opening does.
const SESSION_KEY = 'astrofree:disclaimer'
const acceptedNow = () => {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export default function DisclaimerGate() {
  const [settings, setSettings] = useState<AppSettings | null>(null)
  const [open, setOpen] = useState(acceptedNow)
  const [version, setVersion] = useState('')
  // An update can finish downloading while the warning is still on screen; the app is told afterwards.
  const [updateReady, setUpdateReady] = useState<string | null>(null)
  useEffect(() => (open ? undefined : window.astro.onUpdateReady(setUpdateReady)), [open])

  useEffect(() => {
    if (open) return
    void (async () => {
      const [saved, charts, info] = await Promise.all([window.astro.settings.get(), window.astro.charts.list(), window.astro.info()])
      if (saved.disclaimerHidden === info.version) return setOpen(true)
      const s = withSystemLanguage(saved, charts.length)
      if (s.theme !== 'system') document.documentElement.setAttribute('data-theme', s.theme)
      setVersion(info.version)
      setSettings(s)
    })()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (open) return <App updateReady={updateReady} />
  if (!settings) return null
  setLang(settings.uiLanguage, settings.dateOrder)

  const accept = async (hide: boolean) => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      /* storage unavailable */
    }
    // The app reads the settings again when it starts, so they are written first.
    await window.astro.settings
      .set({ ...settings, disclaimerAcceptedAt: new Date().toISOString(), disclaimerHidden: hide ? version : undefined })
      .catch(() => undefined)
    setOpen(true)
  }
  return (
    <Disclaimer
      language={settings.uiLanguage}
      onLanguage={(uiLanguage) => {
        markLangPicked()
        setSettings({ ...settings, uiLanguage })
      }}
      onAccept={accept}
    />
  )
}

function Disclaimer({ language, onLanguage, onAccept }: { language: string; onLanguage: (code: string) => void; onAccept: (hide: boolean) => Promise<void> }) {
  const [ok, setOk] = useState(false)
  const [hide, setHide] = useState(false)
  const [busy, setBusy] = useState(false)
  const check = useRef<HTMLInputElement>(null)
  useEffect(() => check.current?.focus({ preventScroll: true }), [])
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!ok || busy) return
    setBusy(true)
    void onAccept(hide)
  }
  return (
    <div className="modal-back disclaimer-back">
      <form className="modal disclaimer" role="alertdialog" aria-modal="true" aria-labelledby="disclaimer-title" aria-describedby="disclaimer-text" onSubmit={submit}>
        <div className="disclaimer-head">
          <h2 id="disclaimer-title">{t('Önemli uyarı')}</h2>
          <Select value={language} aria-label={t('Arayüz dili')} onChange={(e) => onLanguage(e.target.value)}>
            {LOCALES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </Select>
        </div>
        <div id="disclaimer-text">
          <p>{t('AstroFree’yi kullanmadan önce lütfen okuyun:')}</p>
          <ul>
            <li>{t('Bu uygulamadaki yazılar, yorumlar ve yapay zekâ sohbetleri gerçeği yansıtmayabilir ve hata içerebilir.')}</li>
            <li>{t('Yorumlar eğlence amaçlıdır; kesin bilgi, kehanet ya da profesyonel tavsiye değildir.')}</li>
            <li>{t('Sağlık, hukuk, para, ilişkiler ya da başka bir konuda kişisel bir karar almadan önce mutlaka alanında uzman birine danışın.')}</li>
            <li>
              {t(
                '“Uygun” gösterilen günler dahil hiçbir yazı, tarih ya da yanıt bir tavsiye ya da yönlendirme değildir. Kararlarınızın ve sonuçlarının sorumluluğu size aittir; AstroFree ve geliştiricileri, yasaların izin verdiği ölçüde, sorumluluk kabul etmez.'
              )}
            </li>
          </ul>
        </div>
        <div className="terms-ack">
          <label className="terms-check">
            <input ref={check} type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
            <span>
              {t(
                'Bu uyarıyı özellikle okudum. Yorumların eğlence amaçlı olduğunu, gerçeği yansıtmayabileceğini, kişisel kararlarımdan önce bir uzmana danışmam gerektiğini ve kararlarımın sorumluluğunun bana ait olduğunu kabul ediyorum.'
              )}
            </span>
          </label>
        </div>
        <footer className="actions">
          <label className="terms-check">
            <input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} />
            <span>{t('Bu sürümde bir daha gösterme')}</span>
          </label>
          <span className="grow" />
          <button type="submit" className="primary" disabled={!ok || busy}>
            {t('Kabul ediyorum, devam et')}
          </button>
        </footer>
      </form>
    </div>
  )
}
