// The language of the very first start, before the user has chosen one.
import { pickLocale } from '@shared/i18n'
import type { AppSettings } from '@shared/types'

const PICKED = 'astrofree:lang-picked'

/** Remember that the language was chosen by hand (safe when storage is unavailable). */
export function markLangPicked(): void {
  try {
    localStorage.setItem(PICKED, '1')
  } catch {
    /* storage unavailable */
  }
}

function langPicked(): boolean {
  try {
    return localStorage.getItem(PICKED) === '1'
  } catch {
    return false
  }
}

/** First run: speak the system language until the user picks another. */
export const withSystemLanguage = (s: AppSettings, chartCount: number): AppSettings =>
  !s.onboarded && chartCount === 0 && !langPicked() ? { ...s, uiLanguage: pickLocale(navigator.languages).code } : s
