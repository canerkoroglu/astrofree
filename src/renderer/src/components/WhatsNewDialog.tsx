// Release notes, opened from Settings → About (never on their own). Newest version first.
import { useEffect, useRef } from 'react'
import ModalClose from './ModalClose'
import { WHATS_NEW } from '@shared/whatsnew'
import { getLang, t } from '../lib/i18n'

export default function WhatsNewDialog({ onClose }: { onClose: () => void }) {
  const lang = getLang()
  // Focused without scrolling: autoFocus would open a long list at its end, on the oldest notes.
  const done = useRef<HTMLButtonElement>(null)
  useEffect(() => done.current?.focus({ preventScroll: true }), [])
  return (
    <div
      className="modal-back"
      onMouseDown={(e) => {
        e.stopPropagation()
        if (e.target === e.currentTarget) onClose()
      }}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return
        e.stopPropagation()
        onClose()
      }}
    >
      <div className="modal whats-new" role="dialog" aria-label={t('Yenilikler')}>
        <ModalClose onClose={onClose} />
        <h2>{t('Yenilikler')}</h2>
        {WHATS_NEW.map((n) => (
          <section key={n.version}>
            <h3>{n.version}</h3>
            <ul>
              {(n.items[lang] ?? n.items.en).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ))}
        <div className="actions">
          <button className="primary" ref={done} onClick={onClose}>
            {t('Kapat')}
          </button>
        </div>
      </div>
    </div>
  )
}
