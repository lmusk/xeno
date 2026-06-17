import { Trans } from '@lingui/macro'
import { Decimal, Utils } from '@animeswap.org/v1-sdk'
import { ButtonPrimary } from 'components/Button'
import FarmTable, { FarmData } from 'components/farms/FarmTable'
import { getChainInfoOrDefault } from 'constants/chainInfo'
import { BIG_INT_ZERO } from 'constants/misc'
import { Pair, pairKey, getCurveType } from 'hooks/common/Pair'
import { useEffect, useState, useContext } from 'react'
import { Text } from 'rebass'
import ConnectionInstance from 'state/connection/instance'
import { useCountUp } from 'use-count-up'
import { useChainId } from 'state/user/hooks'
import { useAccount } from 'state/wallets/hooks'
import styled, { ThemeContext } from 'styled-components/macro'
import { formatDollarAmount } from 'utils/formatDollarAmt'
import { useUpdateLoadedPage } from 'featureFlags'

import { AutoColumn } from '../../components/Column'
import { RowBetween } from '../../components/Row'
import { ThemedText } from '../../theme'

const ChartContainer = styled.div`
  width: 100%;
  min-width: 320px;
  max-width: 1200px;
  padding: 0px 12px;
`

const TitleRow = styled(RowBetween)`
  ${({ theme }) => theme.mediaWidth.upToSmall`
    flex-wrap: wrap;
    gap: 12px;
    width: 100%;
  `};
`

const ResponsiveButtonPrimary = styled(ButtonPrimary)`
  width: fit-content;
  border-radius: 12px;
`

const EmptyProposals = styled.div`
  border: 1px solid ${({ theme }) => theme.deprecated_text4};
  padding: 16px 12px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

async function queryPrice(pairs: { [pairKey: string]: Pair }, coinX: string, coinY: string): Promise<Decimal> {
  if (coinX === coinY) return Utils.d(1)
  let y_per_x = BIG_INT_ZERO
  let pair_x_y = pairs[pairKey(coinX, coinY, getCurveType('Uncorrelated'))] ?? pairs[pairKey(coinX, coinY, getCurveType('Stable'))]
  if (!pair_x_y) {
    const pair_x_y_u = await ConnectionInstance.getPair(coinX, coinY, getCurveType('Uncorrelated'))
    const pair_x_y_s = await ConnectionInstance.getPair(coinX, coinY, getCurveType('Stable'))
    if (pair_x_y_u) {
      let k_s = Utils.d(0)
      const k_u = Utils.d(pair_x_y_u.coinXReserve).mul(Utils.d(pair_x_y_u.coinYReserve)).sqrt()
      if (pair_x_y_s) {
        k_s = Utils.d(pair_x_y_s.coinXReserve).mul(Utils.d(pair_x_y_s.coinYReserve)).sqrt()
      }
      if (k_u.greaterThan(k_s)) {
        pair_x_y = pair_x_y_u
      } else {
        pair_x_y = pair_x_y_s
      }
    } else if (pair_x_y_s) {
      pair_x_y = pair_x_y_s
    }
  }
  if (pair_x_y) {
    if (pair_x_y.coinX == coinX) {
      y_per_x = Utils.d(pair_x_y.coinYReserve).div(Utils.d(pair_x_y.coinXReserve))
    } else {
      y_per_x = Utils.d(pair_x_y.coinXReserve).div(Utils.d(pair_x_y.coinYReserve))
    }
  }
  return y_per_x
}

async function queryToUnitCoin(
  pairs: { [pairKey: string]: Pair },
  coinX: string,
  coinXReserve: string,
  coinY: string,
  coinYReserve: string,
  unitCoin: string
): Promise<Decimal> {
  const unit_per_x = await queryPrice(pairs, coinX, unitCoin)
  if (unit_per_x.gt(0)) {
    return unit_per_x.mul(Utils.d(coinXReserve)).mul(2)
  }
  const unit_per_y = await queryPrice(pairs, coinY, unitCoin)
  if (unit_per_y.gt(0)) {
    return unit_per_y.mul(Utils.d(coinYReserve)).mul(2)
  }
  return BIG_INT_ZERO
}

export default function Farm() {
  const account = useAccount()
  const chainId = useChainId()
  const theme = useContext(ThemeContext)
  const updateLoadedPage = useUpdateLoadedPage()
  const { nativeCoin, stableCoin, rewardCoin } = getChainInfoOrDefault(chainId)
  const [farmDatas, setFarmDatas] = useState<FarmData[]>([])
  const [seeAll, setSeeAll] = useState<boolean>(false)
  const [tvlUSD, setTvlUSD] = useState<number>(0)
  const [isScanned, setIsScanned] = useState<boolean>(false)
  const [fetchingInfo, setFetchingInfo] = useState<boolean>(false)
  const [refetchInfoConunt, setRefetchInfoCount] = useState<number>(0)
  const tvlUSDCounting = useCountUp({
    isCounting: true,
    end: tvlUSD,
    duration: 3.2
  })

  useEffect(() => {
    if (tvlUSD > 0) {
      tvlUSDCounting.reset()
    }
  }, [tvlUSD])

  useEffect(() => {
    let timeId = setTimeout(function incraseRefreshCount() {
      if (!fetchingInfo) {
        setRefetchInfoCount(refetchInfoConunt + 1)
      }
      timeId = setTimeout(incraseRefreshCount, 30000)
    }, 30000)

    window.addEventListener('refetchFarmInfo', () => {
      if (!fetchingInfo) {
        setRefetchInfoCount(refetchInfoConunt + 1)
      }
    })

    return () => {
      window.removeEventListener('refetchFarmInfo', () => {})
      clearTimeout(timeId)
    }
  }, [fetchingInfo])

  useEffect(() => {
    const key1 = pairKey(nativeCoin?.address, rewardCoin?.address, getCurveType('Uncorrelated'))
    const key2 = pairKey(stableCoin?.address, rewardCoin?.address, getCurveType('Uncorrelated'))
    const prepareFarmData = async () => {
      setFetchingInfo(true)
      const pairs = await ConnectionInstance.getWhiteListPair(chainId)
      const farms = await ConnectionInstance.getFarmInfoFromMasterChef(chainId, account, rewardCoin?.address)
      const USD_per_APT = await queryPrice(pairs, nativeCoin.address, stableCoin.address)
      const APT_per_SUCKR = await queryPrice(pairs, rewardCoin.address, nativeCoin.address)
      const USD_per_SUCKR = USD_per_APT.mul(APT_per_SUCKR)

      let totalTvlUSD = BIG_INT_ZERO
      const tempFarmData: FarmData[] = []
      for (const farm of Object.values(farms)) {
        let APY = 0
        let tvlAPT = BIG_INT_ZERO
        let tvlUSD = BIG_INT_ZERO
        let isRelatedToRewardToken = false
        // when the pool is farming pool
        if (!farm.isStakingPool) {
          let pair = pairs[pairKey(farm.coinX, farm.coinY, farm.curveType)]
          if (!pair) {
            pair = await ConnectionInstance.getPair(farm.coinX, farm.coinY, farm.curveType)
          }
          if (!pair) continue
          const key = pairKey(pair.coinX, pair.coinY, pair.curveType)
          tvlAPT = await queryToUnitCoin(
            pairs,
            pair.coinX,
            pair.coinXReserve,
            pair.coinY,
            pair.coinYReserve,
            nativeCoin.address
          )
          if (tvlAPT.gt(0)) {
            tvlUSD = tvlAPT.mul(USD_per_APT)
          } else {
            tvlUSD = await queryToUnitCoin(
              pairs,
              pair.coinX,
              pair.coinXReserve,
              pair.coinY,
              pair.coinYReserve,
              stableCoin.address
            )
            tvlAPT = tvlUSD.div(USD_per_APT)
          }
          tvlUSD = tvlUSD.mul(farm.lpStaked).div(pair.lpTotal)
          isRelatedToRewardToken = (key == key1 || key == key2) ? true : false
        } else {  // when the pool is for SUCKR staking
          tvlUSD = Utils.d(farm.lpStaked).mul(USD_per_SUCKR)
          isRelatedToRewardToken = true
        }
        if (tvlUSD.gt(0)) {
          console.log(farm.APY.div(100000000).toString())
          console.log(farm.lpStaked)
          APY = farm.APY.mul(Utils.d(USD_per_SUCKR)).div(tvlUSD).toNumber()
        }
        totalTvlUSD = totalTvlUSD.add(tvlUSD)

        tempFarmData.push({
          APY,
          farm,
          volumeUSD: 0,
          volumeUSDWeek: 0,
          isRelatedToRewardToken,
          tvlUSD: tvlUSD.div(Utils.pow10(stableCoin.decimals)).toNumber(),
        })
      }
      setFarmDatas(tempFarmData)
      setTvlUSD(totalTvlUSD.div(Utils.pow10(stableCoin.decimals)).toNumber())
      setFetchingInfo(false)
      setIsScanned(true)
      updateLoadedPage('farm')
    }
    prepareFarmData()
  }, [refetchInfoConunt])

  return (
    <ChartContainer>
      <AutoColumn gap="lg" justify="center">
        <AutoColumn gap="md" style={{ width: '100%' }}>
          <TitleRow style={{ marginTop: '1rem' }} padding={'0'}>
            <ThemedText.DeprecatedMediumHeader style={{ marginTop: '0.5rem', justifySelf: 'flex-start' }}>
              All Farms
            </ThemedText.DeprecatedMediumHeader>
            <ThemedText.DeprecatedMediumHeader style={{ marginTop: '0.5rem', justifySelf: 'flex-start' }}>
              TVL: {formatDollarAmount(Utils.d(tvlUSDCounting.value as string).toNumber())}
            </ThemedText.DeprecatedMediumHeader>
            {!seeAll && (
              <ResponsiveButtonPrimary
                padding="6px 8px"
                style={{ marginTop: '0.5rem', justifySelf: 'flex-end' }}
                onClick={() => {
                  setSeeAll(true)
                }}
              >
                <Text fontWeight={500} fontSize={16}>
                  See All
                </Text>
              </ResponsiveButtonPrimary>
            )}
          </TitleRow>
          {farmDatas.length > 0 || !isScanned ? (
            <FarmTable poolDatas={farmDatas} maxItems={seeAll ? 200 : 10} />
          ) : isScanned && (
            <EmptyProposals>
              <ThemedText.DeprecatedBody color={theme.deprecated_text3} textAlign="center">
                <Trans>No farms found.</Trans>
              </ThemedText.DeprecatedBody>
            </EmptyProposals>
          )}
        </AutoColumn>
      </AutoColumn>
    </ChartContainer>
  )
}
