import { useAtom } from 'jotai'
import { atomWithStorage, useAtomValue } from 'jotai/utils'
import { createContext, ReactNode, useCallback, useContext, useState } from 'react'
import { useLocation } from 'react-router-dom'

import './style.css'

interface FeatureFlagsContextType {
  isLoaded: boolean
  flags: Record<string, string>
}

interface LoadedPageContextType {
  loadedPage: string
}

const FeatureFlagContext = createContext<FeatureFlagsContextType>({ isLoaded: false, flags: {} })
const LoadedPageContext = createContext<[LoadedPageContextType, (state: LoadedPageContextType) => void]>([
  { loadedPage: null },
  (state: LoadedPageContextType) => {}
])

export function useFeatureFlagsContext(): FeatureFlagsContextType {
  const context = useContext(FeatureFlagContext)
  if (!context) {
    throw Error('Feature flag hooks can only be used by children of FeatureFlagProvider.')
  } else {
    return context
  }
}

/* update and save feature flag settings */
export const featureFlagSettings = atomWithStorage<Record<string, string>>('featureFlags', {})

export function useUpdateFlag() {
  const [featureFlags, setFeatureFlags] = useAtom(featureFlagSettings)

  return useCallback(
    (featureFlag: string, option: string) => {
      featureFlags[featureFlag] = option
      setFeatureFlags(featureFlags)
    },
    [featureFlags, setFeatureFlags]
  )
}

export function useUpdateLoadedPage() {
  const [state, setState] = useContext(LoadedPageContext)
  return useCallback(
    (loadedPageName: string) => {
      setState({
        ...state,
        loadedPage: loadedPageName
      })
    },
    [state, setState]
  )
}

export function FeatureFlagsProvider({ children }: { children: ReactNode }) {
  // TODO(vm): `isLoaded` to `true` so `App.tsx` will render. Later, this will be dependent on
  // flags loading from Amplitude, with a timeout.
  const featureFlags = useAtomValue(featureFlagSettings)
  const value = {
    isLoaded: true,
    flags: featureFlags,
  }
  return <FeatureFlagContext.Provider value={value}>{children}</FeatureFlagContext.Provider>
}

export function LoadedPageProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({
    loadedPage: null
  })
  return <LoadedPageContext.Provider value={[state, setState]}>{children}</LoadedPageContext.Provider>
}

export function useFeatureFlagsIsLoaded(): boolean {
  return useFeatureFlagsContext().isLoaded
}

const pageNameList = ['swap', 'liquidity', 'pool', 'farm', 'lottery', 'liq.aptos']

export function usePageIsLoaded(): boolean {
  const { pathname } = useLocation()
  const [state, setState] = useContext(LoadedPageContext)
  // const isPageyActive = pathname.startsWith(`/${state.loadedPage}`)

  if (!state.loadedPage) {
    document.body.classList.add('overflow-hidden')
    return false
  }
  else {
    document.body.classList.remove('overflow-hidden')
    return true
  }
}

export enum BaseVariant {
  Control = 'control',
  Enabled = 'enabled',
}

export enum FeatureFlag {
  phase0 = 'phase0',
  phase1 = 'phase1',
}

export function useBaseFlag(flag: string): BaseVariant {
  switch (useFeatureFlagsContext().flags[flag]) {
    case 'enabled':
      return BaseVariant.Enabled
    case 'control':
    default:
      return BaseVariant.Control
  }
}
