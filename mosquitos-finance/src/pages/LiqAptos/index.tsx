import { useEffect } from 'react'
import AppBody from '../AppBody'
import { Trans } from '@lingui/macro'
import { ThemedText } from '../../theme'
import { RowBetween, RowFixed } from '../../components/Row'
import { Wrapper } from '../Liquidity/styleds'
import { BlueCard } from '../../components/Card'
import { AutoColumn, ColumnCenter } from '../../components/Column'
import { useUpdateLoadedPage } from 'featureFlags'

export default function LiqAptos() {
  const updateLoadedPage = useUpdateLoadedPage()

  useEffect(() => {
    updateLoadedPage('liq-aptos')
  }, [])

  return (
    <AppBody>
      <Wrapper>
        <RowFixed style={{ marginBottom: '15px' }}>
          <ThemedText.DeprecatedBlack fontWeight={500} fontSize={16} style={{ marginRight: '8px' }}>
            <Trans>Liquid Staking *Coming Soon*</Trans>
          </ThemedText.DeprecatedBlack>
        </RowFixed>
        <AutoColumn gap="20px">
          <ColumnCenter>
            <BlueCard>
              <AutoColumn gap="10px">
                <ThemedText.DeprecatedLink fontWeight={600} color={'deprecated_primaryText1'}>
                  <Trans>
                    Mosquitos Finance will implement a liquid staking feature that lets anyone stake their APT tokens so that they can contribute to governance, decentralisation while earning yield and maintaining liquidity.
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
