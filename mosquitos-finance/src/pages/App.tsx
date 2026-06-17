import Footer from 'components/Footer'
import Loader from 'components/Loader'
import TopLevelModals from 'components/TopLevelModals'
import { usePageIsLoaded, useFeatureFlagsIsLoaded } from 'featureFlags'
import { Suspense, useState, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import styled from 'styled-components/macro'

// import { useAnalyticsReporter } from '../components/analytics'
import ErrorBoundary from '../components/ErrorBoundary'
import Header from '../components/Header'
import Popups from '../components/Popups'
import { PageLoader } from '../components/Loader'
import DarkModeQueryParamReader from '../theme/DarkModeQueryParamReader'
import AddLiquidity from './AddLiquidity'
import { RedirectDuplicateTokenIds } from './AddLiquidity/redirects'
import Swap from './Swap'
import Farm from './Farm'
import Chart from './Chart'
import Lottery from './Lottery'
import LiqAptos from './LiqAptos'
import Liquidity from './Liquidity'
import RemoveLiquidity from './RemoveLiquidity'
import { RedirectPathToSwapOnly, RedirectToSwap } from './Swap/redirects'

const AppWrapper = styled.div`
  display: flex;
  flex-flow: column;
  align-items: flex-start;
  min-height: 100vh;
`

const BodyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 120px 16px 0px 16px;
  align-items: center;
  flex: 1;
  z-index: 1;

  ${({ theme }) => theme.mediaWidth.upToSmall`
    padding: 4rem 8px 16px 8px;
  `};
`

const HeaderWrapper = styled.div`
  ${({ theme }) => theme.flexRowNoWrap}
  width: 100%;
  justify-content: space-between;
  position: fixed;
  top: 0;
  z-index: 2;
`

const FooterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: center;
  position: flex;
  align-items: center;
  padding: 60px 0px 70px 0px;
`

const CopyRight = styled.div`
  font-size: 9px;
  text-align: center;
  max-width: 646px;
  color: black;
  font-weight: 500;
`

export default function App() {
  const isLoaded = useFeatureFlagsIsLoaded()
  const isPageLoaded = usePageIsLoaded()
  const { pathname } = useLocation()
  const [enableLoading, setEnableLoading] = useState(true)

  // useAnalyticsReporter()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    if (isPageLoaded) {
      setTimeout(() => {
        setEnableLoading(!isPageLoaded)
      }, 1000)
    } else {
      setEnableLoading(!isPageLoaded)
    }
  }, [isPageLoaded])

  return (
    <>
      <PageLoader enabled={ isPageLoaded ? enableLoading : !isPageLoaded } />
      <ErrorBoundary>
        <DarkModeQueryParamReader />
        <AppWrapper>
          <HeaderWrapper>
            <Header />
          </HeaderWrapper>
          <BodyWrapper>
            <Popups />
            <TopLevelModals />
            <Suspense fallback={<Loader />}>
              {isLoaded ? (
                <Routes>
                  <Route path="swap/:toCoin" element={<RedirectToSwap />} />
                  <Route path="swap" element={<Swap />} />
                  <Route path="liquidity" element={<Liquidity />} />
                  <Route path="add" element={<RedirectDuplicateTokenIds />}>
                    <Route path=":coinIdA" element={<AddLiquidity />} />
                    <Route path=":coinIdA/:coinIdB" element={<AddLiquidity />} />
                  </Route>
                  <Route path="remove/:coinIdA/:coinIdB" element={<RemoveLiquidity />} />
                  <Route path="pool" element={<Chart />} />
                  <Route path="farm" element={<Farm />} />
                  <Route path="lottery" element={<Lottery />} />
                  <Route path="liq-aptos" element={<LiqAptos />} />
                  <Route path="*" element={<RedirectPathToSwapOnly />} />
                </Routes>
              ) : (
                <Loader />
              )}
            </Suspense>
          </BodyWrapper>
          <FooterWrapper>
            <Footer />
            <CopyRight>
              © 2023 Mosquitos.finance All Rights Reserved. We are not associated, affiliated, authorized, endorsed by or in any way officially connected with either Aptos Labs or Pontem Technology Ltd. or any of its subsidiaries or its affiliates. All product and company names are trademarks™ or registered® trademarks of their respective holders.
            </CopyRight>
          </FooterWrapper>
          {/* <BottomRightLogo /> */}
          {/* <BottomLeftLogo /> */}
        </AppWrapper>
      </ErrorBoundary>
    </>
  )
}
