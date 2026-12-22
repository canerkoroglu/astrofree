// Keeps one failing part of the screen from blanking the whole window: shows what happened, with
// a retry, a reload and "Report a problem". React logs the error itself, so it is in that report.
import { Component, type ReactNode } from 'react'
import { t } from '../lib/i18n'
import ReportDialog from './ReportDialog'

interface Props {
  children: ReactNode
  /** A new value (another tab or chart) shows the content again. */
  resetKey?: string
}

export default class ErrorBoundary extends Component<Props, { failed: boolean; report: boolean }> {
  state = { failed: false, report: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidUpdate(prev: Props) {
    if (this.state.failed && prev.resetKey !== this.props.resetKey) this.retry()
  }

  retry = () => this.setState({ failed: false, report: false })

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="crash" role="alert">
        <h2>{t('Bir sorun oldu')}</h2>
        <p className="muted">{t('Bu bölüm gösterilemedi. Kayıtlı haritalarınız ve sohbetleriniz yerinde duruyor.')}</p>
        <div className="crash-actions">
          <button className="primary" onClick={this.retry}>
            {t('Yeniden dene')}
          </button>
          <button onClick={() => window.location.reload()}>{t('Uygulamayı yeniden yükle')}</button>
          <button onClick={() => this.setState({ report: true })}>{t('Sorun bildir…')}</button>
        </div>
        {this.state.report && <ReportDialog onClose={() => this.setState({ report: false })} />}
      </div>
    )
  }
}
