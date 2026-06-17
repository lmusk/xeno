import '@reach/dialog/styles.css'
import 'inter-ui'
import 'components/analytics'

import { FeatureFlagsProvider } from 'featureFlags'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { HashRouter, useLocation } from 'react-router-dom'

import { LanguageProvider } from './i18n/LanguageProvider'
import { LoadedPageProvider } from 'featureFlags'
import App from './pages/App'
import * as serviceWorkerRegistration from './serviceWorkerRegistration'
import store from './state'
import UserUpdater from './state/user/updater'
import ThemeProvider, { ThemedGlobalStyle, ThemeGlobalStyleForUpcomingPage } from './theme'
import RadialGradientByChainUpdater from './theme/RadialGradientByChainUpdater'

function Updaters() {
  return (
    <>
      {/* <RadialGradientByChainUpdater /> */}
      <UserUpdater />
    </>
  )
}

function ThemedGlobalStyleWrapper() {
  const { pathname } = useLocation()

  const isNotLaunched = pathname.startsWith('/lottery') || pathname.startsWith('/liq-aptos')

  if (!isNotLaunched) {
    return <ThemedGlobalStyle />
  }

  return <ThemeGlobalStyleForUpcomingPage />
}

const container = document.getElementById('root') as HTMLElement

createRoot(container).render(
  <StrictMode>
    <Provider store={store}>
      <FeatureFlagsProvider>
        <HashRouter>
          <LanguageProvider>
            <Updaters />
            <ThemeProvider>
              <ThemedGlobalStyleWrapper />
              <LoadedPageProvider>
                <App />
              </LoadedPageProvider>
            </ThemeProvider>
          </LanguageProvider>
        </HashRouter>
      </FeatureFlagsProvider>
    </Provider>
  </StrictMode>
)

if (process.env.REACT_APP_SERVICE_WORKER !== 'false') {
  serviceWorkerRegistration.register()
}
