import { useEffect } from 'react'
import AppBody from '../AppBody'
import { Trans } from '@lingui/macro'
import { ThemedText } from '../../theme'
import { RowFixed } from '../../components/Row'
import { Wrapper } from '../Liquidity/styleds'
import { BlueCard } from '../../components/Card'
import { AutoColumn, ColumnCenter } from '../../components/Column'
import { useUpdateLoadedPage } from 'featureFlags'

export default function Lottery() {
  const updateLoadedPage = useUpdateLoadedPage()

  useEffect(() => {
    updateLoadedPage('lottery')
  }, [])

  return (
    <AppBody>
      <Wrapper>
        <RowFixed style={{ marginBottom: '15px' }}>
          <ThemedText.DeprecatedBlack fontWeight={500} fontSize={16} style={{ marginRight: '8px' }}>
            <Trans>Lottery *Coming Soon*</Trans>
          </ThemedText.DeprecatedBlack>
        </RowFixed>
        <AutoColumn gap="20px">
          <ColumnCenter>
            <BlueCard>
              <AutoColumn gap="10px">
                <ThemedText.DeprecatedLink fontWeight={600} color={'deprecated_primaryText1'}>
                  <Trans>
                    Why Lottery?<br></br>
                    First and foremost, it is about having fun, because all people have a certain primal drive and inclination to gamble. With this in mind, let's have fun.
                    <br></br><br></br>
                    However, the lottery serves a much bigger duty in our protocol. It plays a notable role in maintaining the balance between inflation/sell-pressure and deflation.
                  </Trans>
                </ThemedText.DeprecatedLink>
              </AutoColumn>
            </BlueCard>
          </ColumnCenter>
        </AutoColumn>
      </Wrapper>
    </AppBody>
  )
}
