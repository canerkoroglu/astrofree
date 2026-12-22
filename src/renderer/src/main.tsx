import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/public-sans/400.css'
import '@fontsource/public-sans/500.css'
import '@fontsource/public-sans/600.css'
import '@fontsource/public-sans/700.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/noto-sans-symbols/400.css'
import '@fontsource/noto-sans-symbols-2/400.css'
import './styles.css'
import DisclaimerGate from './components/DisclaimerGate'
import ErrorBoundary from './components/ErrorBoundary'
import { installTooltips } from './lib/tooltip'

installTooltips()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <DisclaimerGate />
    </ErrorBoundary>
  </StrictMode>
)
